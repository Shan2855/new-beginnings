-- One versioned save bundle per authenticated player. No guest/anon access.
create table public.nb_player_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision text not null check (length(revision) between 1 and 128),
  payload jsonb not null check (
    jsonb_typeof(payload) = 'object'
    and payload->>'format' = 'new-beginnings'
    and payload->>'version' = '2'
    and payload->>'revision' = revision
    and octet_length(payload::text) <= 2000000
  ),
  updated_at timestamptz not null default now()
);
alter table public.nb_player_saves enable row level security;
revoke all on table public.nb_player_saves from public, anon, authenticated;
grant select, insert, update on table public.nb_player_saves to authenticated;
create policy nb_save_select on public.nb_player_saves for select to authenticated
  using ((select auth.uid()) = user_id);
create policy nb_save_insert on public.nb_player_saves for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy nb_save_update on public.nb_player_saves for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Atomic compare-and-swap: stale sessions can't overwrite the current server save.
-- SECURITY INVOKER deliberately keeps ownership policies in force.
create function public.nb_commit_save(p_expected text, p_revision text, p_payload jsonb)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  player uuid := auth.uid();
  changed integer;
begin
  if player is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_revision is null or p_payload is null or p_payload->>'revision' is distinct from p_revision then
    raise exception 'Invalid save revision' using errcode = '22023';
  end if;
  if p_expected is null then
    insert into public.nb_player_saves(user_id, revision, payload)
    values (player, p_revision, p_payload)
    on conflict (user_id) do nothing;
  else
    update public.nb_player_saves
    set revision = p_revision, payload = p_payload, updated_at = now()
    where user_id = player and revision = p_expected;
  end if;
  get diagnostics changed = row_count;
  if changed = 1 then return true; end if;
  -- If the network disconnected after the server committed, retry is safe.
  return exists (
    select 1 from public.nb_player_saves
    where user_id = player and revision = p_revision and payload = p_payload
  );
end;
$$;
revoke execute on function public.nb_commit_save(text,text,jsonb) from public, anon, authenticated;
grant execute on function public.nb_commit_save(text,text,jsonb) to authenticated;
