/* Authenticated save synchronization. Local, guest and account saves stay separated.
   The server atomically verifies the previous revision before accepting a write. */
(function () {
  const config = window.NBCloudConfig, store = window.NBSave;
  async function timedFetch(input,options={}) {
    const ctl=new AbortController(), timer=setTimeout(()=>ctl.abort(),12000);
    const outer=options.signal;
    const abort=()=>ctl.abort();
    if(outer?.aborted) ctl.abort(); else outer?.addEventListener('abort',abort,{once:true});
    try { return await fetch(input,{...options,signal:ctl.signal}); }
    finally { clearTimeout(timer);outer?.removeEventListener('abort',abort); }
  }
  const api = window.supabase?.createClient(config.url, config.key, {
    global: { fetch: timedFetch },
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  let player = null, base = null, queued = null, inFlight = null, conflict = false, ready = false, checked = false;
  let status = api ? 'Checking cloud account…' : 'Cloud not available in this build.';
  const baseKey = id => 'nb_cloud_base_' + id;
  function setStatus(s) { status = s; window.NBUI?.cloudStatus?.(s); }
  function readBase(id) { try { return localStorage.getItem(baseKey(id)); } catch { return null; } }
  function setBase(revision) {
    base = revision;
    try { if (revision === null) localStorage.removeItem(baseKey(player.id)); else localStorage.setItem(baseKey(player.id), revision); } catch {}
  }
  function detail(b) { const s=b?.current; return s ? (s.S.chapter > window.SEASON.chapters.length ? 'Season 1 complete' : 'Chapter '+s.S.chapter)+' · '+s.S.picks+' decisions · '+(s.savedAt || 'earlier save') : 'No save'; }
  function requireAPI() { if (!api) throw Error('Cloud service is unavailable. Use the built game website.'); }
  // Bind each REST request to the token of the expected account. Never let another
  // browser tab's account change redirect a queued write into a different account.
  async function request(path, method = 'GET', data) {
    const owner = player?.id;
    const {data:{session},error} = await api.auth.getSession();
    if (error || !session || session.user.id !== owner || player?.id !== owner) throw Error('Sign in to the same game account again.');
    const response = await timedFetch(config.url + '/rest/v1/' + path, {
      method, headers: {apikey:config.key, Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},
      ...(data ? {body:JSON.stringify(data)} : {})
    });
    if (!response.ok) throw Error('Cloud request failed ('+response.status+').');
    return response.json();
  }
  async function remote() {
    const rows = await request('nb_player_saves?select=revision,payload,updated_at&user_id=eq.'+encodeURIComponent(player.id));
    const r = rows[0];
    if (r && (!store.goodBundle(r.payload) || r.revision !== r.payload.revision))
      throw Error('Cloud save is incompatible. No save was overwritten.');
    return r || null;
  }
  function enqueue(b) {
    if (!player || !store.goodBundle(b)) return;
    queued = b;
    if (conflict) { setStatus('Cloud conflict · local progress retained · resolve from title'); return; }
    setStatus('Syncing… keep this page open');
    if (ready) drain();
  }
  function drain() {
    if (inFlight || !ready || !player || conflict || !queued) return inFlight;
    inFlight = (async () => {
      while (queued && !conflict && ready) {
        const target = queued;
        try {
          const saved = await request('rpc/nb_commit_save','POST',{p_expected:base,p_revision:target.revision,p_payload:target});
          if (saved !== true) { conflict = true; setStatus('Cloud conflict · local progress retained · resolve from title'); break; }
          setBase(target.revision);
          if (queued?.revision === target.revision) queued = null;
          setStatus(queued ? 'Syncing… keep this page open' : 'Cloud saved ✓');
        } catch (e) {
          setStatus('Cloud not synced · keep a local backup and retry');
          break;
        }
      }
    })().finally(()=>{inFlight=null;});
    return inFlight;
  }
  async function reconcile(ask) {
    if (!player) return;
    if (inFlight) await inFlight;
    ready = false; checked = false;
    setStatus('Checking cloud save…');
    try {
      const r=await remote(), local=store.snapshot(); checked=true;
      if (!r) {
        // No server save: only upload this account's own local snapshot.
        if (base !== null && local) {
          conflict=true; setStatus('Cloud save missing · local version retained');
          if (!ask || !confirm('The cloud save is missing. Upload this account’s local save?')) return;
        }
        setBase(null); conflict=false; ready=true;
        if (local) enqueue(local); else setStatus('Cloud connected · no story yet');
        return;
      }
      if (!local || local.revision === r.revision || local.revision === base) {
        // Remote is newer or both match. Never upload an old local state.
        if (!local || local.revision !== r.revision) store.acceptCloud(r.payload);
        setBase(r.revision); queued=null; conflict=false; ready=true;
        setStatus('Cloud saved ✓'); return;
      }
      if (r.revision === base) {
        // Previous upload was acknowledged; account has offline changes.
        conflict=false; ready=true; enqueue(local); return;
      }
      // Both devices changed. Do not decide by a possibly inaccurate device clock.
      conflict=true; queued=local;
      setStatus('Two versions found · resolve from title');
      if (!ask) return;
      if (confirm('Two different saved stories were found.\nCloud: '+detail(r.payload)+'\nThis device: '+detail(local)+'\n\nUse the cloud story? Your local story will be archived.')) {
        setBase(r.revision); queued=null; conflict=false; ready=true;
        store.archiveLocalAndAccept(r.payload);
        if (!queued) setStatus('Cloud saved ✓');
      } else if (confirm('Keep this device’s story instead? The previous cloud story will first be retained as a local archive.')) {
        // Retain the server's current state before uploading the chosen local state.
        setBase(r.revision); conflict=false; ready=true;
        store.keepLocalAgainstRemote(local,r.payload);
      } else { setStatus('Two versions found · neither overwritten'); }
    } catch(e) {
      // Offline use is allowed. A future retry must compare the last acknowledged base.
      ready=true; setStatus('Cloud not available · local account save retained');
    }
  }
  async function activate(user,askGuest) {
    const guest=store.snapshot();
    player={id:user.id,email:user.email||''};
    base=readBase(player.id); ready=false; conflict=false; queued=null;
    store.account(player.id);
    await reconcile(true);
    if (askGuest && checked && ready && !conflict && !store.snapshot() && guest &&
      confirm('Copy this device’s guest story into your new game account? The original guest save stays on this device.')) {
      store.adoptGuest(guest);
    }
  }
  async function init() {
    if (!api) { setStatus(status); return; }
    try {
      const {data:{session},error}=await api.auth.getSession();
      if (error) throw error;
      if (session) await activate(session.user,false);
      else setStatus('Guest mode · sign in for cloud saves');
    } catch { setStatus('Cloud sign-in unavailable · guest mode'); }
  }
  async function login(email,password) {
    requireAPI();
    const {data,error}=await api.auth.signInWithPassword({email,password});
    if(error) throw error;
    await activate(data.user,true);
  }
  async function register(email,password) {
    requireAPI();
    const {data,error}=await api.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}});
    if(error) throw error;
    if(data.session) { await activate(data.user,true); return true; }
    return false;
  }
  async function logout() {
    if (inFlight) await inFlight;
    if (queued && !confirm('Cloud progress has not fully synced. Sign out anyway? Your account save remains on this device.')) return false;
    const {error}=await api.auth.signOut({scope:'local'}); if(error) throw error;
    ready=false; player=null; queued=null; base=null; conflict=false;
    store.account(null); setStatus('Guest mode · sign in for cloud saves'); return true;
  }
  async function retry(resolve=false) {
    if (!player) return;
    if (inFlight) await inFlight;
    await reconcile(resolve);
    if (inFlight) await inFlight;
  }
  // Reconcile after a network interruption; never guess which branch is newer.
  window.addEventListener?.('online',()=>{ if(player && !conflict) drain()?.catch(()=>{}); });
  window.NBCloud={init,login,register,logout,retry,enqueue,flush: async()=>{if(inFlight) await inFlight; if(queued&&!conflict) await drain();},status:()=>status,player:()=>player,conflict:()=>conflict};
})();
