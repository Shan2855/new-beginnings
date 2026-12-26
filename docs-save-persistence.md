# Save persistence — development branch

This branch targets the three-chapter engine in `claude/game-engine` (`play.html`).
It does not change any scene scripts, art or production deployment.

## Diagnosis

The previous engine wrote only `nb_engine_v1` to localStorage, swallowed
storage exceptions, and checkpointed before root scene steps only. A resumed
nested branch could repeat a preceding choice or lose its effects. Chapter
completion writes could also fail silently. We cannot inspect a player's
Claude mobile app storage, so the exact cause of a missing artifact save is
not established.

## New behavior

- `nb_engine_v2` is a versioned local save bundle; the previous key is left
  untouched and read when there is no new save.
- The current pending story step and all nested frames are saved after effects
  have been applied. Resume re-renders that step instead of applying effects
  again. References point to trusted story steps rather than importing code.
- Three rolling decision backups, one completion checkpoint per completed
  chapter in the current story, and up to five archived snapshots when
  starting/replaying/restoring are available under Saved games & backups.
- Visible storage-write failures; a failed write remains exportable in memory
  while the game is open. Concurrent tabs cannot knowingly overwrite a more
  recent persisted revision.
- Download a JSON save file and re-import it on another browser or device.
  An import is validated, and restoring a save needs confirmation.
- Saved chapter, decision count, player and timestamp are shown on the title page.

## Limits and next step

The local save is not cloud storage. It still depends on the browser and
origin (including the same preview hostname); eviction, app sandboxing,
clearing site data or switching devices can make it inaccessible. Download a
backup before leaving the game. The old artifact's storage is not accessible
to the GitHub code, so this branch cannot recreate missing Chapter 1 choices.
Older saves can resume at their previous root checkpoint, not a nested
position that was never recorded. Pending planner selections and previous
SMS bubbles are not part of the persisted state; committed choices are.
Future edits moving or removing story steps should include a migration for
v2 scene references. Real phone testing and authenticated cloud sync are
still required before production.

For cloud saves, connect a Supabase project and configure authenticated per-user
rows with row-level security; use revision-based conflict checks and preserve
chapter checkpoints. Supply only the public project URL and publishable key
to the client, never a service-role key. Deploy on a stable Vercel URL after
testing; do not replace a live artifact or production branch without approval.

## Test commands

From the repository root:

```sh
node tests/save-persistence.cjs
```

The engine test recreates its JS context while retaining a mock storage
backend, including nested scenes, a completed Chapter 1 and the transition
to Chapter 2. It also exercises portable export/import, failed storage,
legacy migration and stale-tab protection. Existing `NBTEST.all()` runs the
story path tests; they now use isolated in-memory saves, not player storage.

Manual phone smoke test on a private test deployment: open `/play.html` in
the same browser, make a choice, close the tab, reopen the same URL and
continue. Complete Chapter 1, close and reopen; Continue should open Chapter
2 with the previous stats and relationships. From Saved games & backups,
download the file, import it into another browser, and verify the same
chapter, stats and current scene. Then repeat after cloud sync is configured.
Cloud integration is now available on the development branch; see [Cloud saves](docs-cloud-saves.md) for its setup and remaining live tests.
