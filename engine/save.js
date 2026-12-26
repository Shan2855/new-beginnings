/* New Beginnings: versioned, portable saves. No story code is accepted from save files. */
(function () {
  const KEY = 'nb_engine_v2', LEGACY = 'nb_engine_v1';
  const G = window.NB;
  const clone = o => JSON.parse(JSON.stringify(o));
  const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
  const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  let bundle = null, expected = null, sandbox = false, status = '', dirty = false, scope = null;
  const diskKey = () => scope ? KEY + '_' + scope : KEY;
  const blank = () => ({ format: 'new-beginnings', version: 2, revision: null, current: null, backups: [], chapters: {}, archives: [] });

  function stateOK(s) {
    return isObj(s) && Number.isInteger(s.chapter) && s.chapter >= 1 && s.chapter <= 11 &&
      typeof s.name === 'string' && Number.isFinite(s.age) && Object.hasOwn(G.STYLES, s.style) &&
      isObj(s.stats) && G.STATS.every(k => Number.isFinite(s.stats[k])) && isObj(s.rel) &&
      Object.values(s.rel).every(r => isObj(r) && G.AXES.every(k => Number.isFinite(r[k]))) &&
      isObj(s.flags) && Array.isArray(s.memories) && s.memories.every(m => isObj(m) && typeof m.t === 'string') &&
      Array.isArray(s.done) && s.done.every(n => Number.isInteger(n) && n >= 1 && n < 11) &&
      Number.isFinite(s.picks) && Number.isFinite(s.locked) && typeof s.place === 'string';
  }
  function priorOK(sv) {
    return isObj(sv) && stateOK(sv.S) && isObj(sv.pos) && sv.pos.ch === sv.S.chapter &&
      (sv.pos.scene === null || (typeof sv.pos.scene === 'string' &&
      Array.isArray(G.story.ch[sv.pos.ch]?.scenes[sv.pos.scene]) &&
      Number.isInteger(sv.pos.i) && sv.pos.i >= 0 && sv.pos.i <= G.story.ch[sv.pos.ch].scenes[sv.pos.scene].length)) &&
      isObj(sv.starts) && Object.values(sv.starts).every(stateOK) && (!sv.chStart || stateOK(sv.chStart));
  }
  // Story step references are structural paths, not executable contents of an imported file.
  const index = new Map();
  function stepsFor(ch) {
    if (index.has(ch)) return index.get(ch);
    const byId = new Map(), byStep = new WeakMap();
    function walk(steps, path) {
      if (!Array.isArray(steps)) return;
      steps.forEach((s, i) => {
        const id = path + '/' + i;
        byId.set(id, s); byStep.set(s, id);
        walk(s.then, id + '/then'); walk(s.else, id + '/else');
        walk(s.check?.pass, id + '/pass'); walk(s.check?.fail, id + '/fail');
        ['choice', 'plan', 'week'].forEach(k => {
          const options = k === 'choice' ? s.choice : s[k]?.options;
          (options || []).forEach((o, j) => walk(o.then, id + '/' + k + '/' + j));
        });
      });
    }
    Object.entries(G.story.ch[ch]?.scenes || {}).forEach(([scene, steps]) => walk(steps, scene));
    const result = { byId, byStep };
    index.set(ch, result);
    return result;
  }
  function refs(ch, frames, pending) {
    const {byStep} = stepsFor(ch);
    const framesOut = frames.map(f => ({ ids: f.steps.map(s => byStep.get(s)), i: f.i }));
    if (framesOut.some(f => f.ids.some(id => typeof id !== 'string')) || (pending && !byStep.has(pending))) throw Error('Unknown story step');
    return { frames: framesOut, pending: pending ? byStep.get(pending) : null };
  }
  function resolve(sv) {
    const {byId} = stepsFor(sv.pos.ch);
    if (!Array.isArray(sv.frames) || !sv.frames.length) throw Error('Missing scene frames');
    const frames = sv.frames.map(f => {
      if (!Array.isArray(f.ids) || !Number.isInteger(f.i) || f.i < 0 || f.i > f.ids.length || f.ids.some(id => !byId.has(id))) throw Error('Incompatible story position');
      return { steps: f.ids.map(id => byId.get(id)), i: f.i };
    });
    const pending = sv.pending == null ? null : byId.get(sv.pending);
    if (sv.pending != null && (!pending || frames.at(-1).steps[frames.at(-1).i - 1] !== pending)) throw Error('Incompatible pending scene');
    return { frames, pending };
  }
  function valid(sv) {
    if (!priorOK(sv)) return false;
    if (sv.version !== 2 || sv.pos.scene === null) return true; // existing legacy and chapter-completion saves
    try { resolve(sv); return true; } catch { return false; }
  }
  function goodBundle(b) {
    return b?.format === 'new-beginnings' && b.version === 2 && valid(b.current) &&
      Array.isArray(b.backups) && b.backups.every(valid) && isObj(b.chapters) &&
      Object.values(b.chapters).every(valid) && Array.isArray(b.archives) && b.archives.every(valid);
  }
  function report(message) { status = message; if (!sandbox) G.ui?.saveStatus?.(message); }
  function readDisk() {
    try {
      const raw = localStorage.getItem(diskKey());
      if (raw !== null) {
        const b = JSON.parse(raw);
        if (!goodBundle(b)) throw Error('Save data incompatible or damaged');
        return b;
      }
      const old = scope ? null : JSON.parse(localStorage.getItem(LEGACY) || 'null');
      const b = blank();
      if (old !== null) {
        if (!valid(old)) throw Error('Older save is incompatible or damaged');
        b.current = old;
        if (!old.pos.scene && old.S.done.includes(old.S.chapter - 1)) b.chapters[old.S.chapter - 1] = old;
      }
      return b;
    } catch (e) { report('Storage unavailable or unreadable — use a backup; nothing was erased.'); return null; }
  }
  function read() {
    if (sandbox || dirty) return bundle?.current || null;
    const b = readDisk();
    if (b) { bundle = b; expected = b.revision; report(''); }
    return bundle?.current || null;
  }
  function persist(b) {
    b.revision = uid();
    // Keep the newest in-memory snapshot even if writing fails, so it can still be exported.
    if (!sandbox) {
      const disk = readDisk();
      if (!disk || disk.revision !== expected) {
        bundle = b; dirty = true; report('Not saved on this device — storage changed or is unavailable. Export your save now.');
        if (!disk && scope) window.NBCloud?.enqueue(clone(b));
        return false;
      }
      try {
        localStorage.setItem(diskKey(), JSON.stringify(b));
        if (JSON.parse(localStorage.getItem(diskKey())).revision !== b.revision) throw Error('Save verification failed');
      } catch { bundle = b; dirty = true; report('Not saved on this device — export your save now.'); if (scope) window.NBCloud?.enqueue(clone(b)); return false; }
    }
    bundle = b; expected = b.revision; dirty = false; report(''); if (!sandbox && scope) window.NBCloud?.enqueue(clone(b)); return true;
  }
  function write(sv, reason) {
    if (!valid(sv)) { report('Could not save this scene — export the last valid save.'); return false; }
    if (!bundle) { bundle = readDisk() || blank(); expected = bundle.revision; }
    const b = { ...bundle, backups: [...bundle.backups], chapters: {...bundle.chapters}, archives: [...bundle.archives] };
    if (b.current && (reason === 'new' || reason === 'replay')) {
      b.archives = [b.current, ...b.archives].slice(0, 5);
      if (reason === 'new') { b.backups = []; b.chapters = {}; }
      else { Object.keys(b.chapters).forEach(n => { if (+n >= sv.S.chapter) delete b.chapters[n]; }); }
    }
    // Only rotate backups at a decision or chapter boundary, never each dialogue tap.
    if (b.current && (sv.S.picks !== b.current.S.picks || reason === 'chapter')) b.backups = [b.current, ...b.backups].slice(0, 3);
    b.current = clone(sv);
    if (reason === 'chapter') b.chapters[sv.S.chapter - 1] = b.current;
    return persist(b);
  }
  function restore(sv) {
    if (!valid(sv)) throw Error('This save cannot be opened with this story version.');
    const b = bundle || readDisk() || blank();
    // Make restoring a deliberate action; retain current progress as an archive.
    return persist({ ...b, current: clone(sv), archives: [b.current, ...b.archives].filter(Boolean).slice(0, 5) });
  }
  function exportSave(sv) {
    if (!valid(sv)) throw Error('No valid save available');
    return JSON.stringify({format: 'new-beginnings-save', version: 2, save: sv}, null, 2);
  }
  function importSave(raw) {
    if (raw.length > 2e6) throw Error('Save file is too large.');
    const data = JSON.parse(raw);
    if (data.format !== 'new-beginnings-save' || data.version !== 2 || !valid(data.save)) throw Error('Not a compatible New Beginnings save.');
    return data.save;
  }
  function account(id) {
    scope = id || null; bundle = null; expected = null; dirty = false; report('');
    read();
    return bundle?.current || null;
  }
  function acceptCloud(remote) {
    if (!scope || !goodBundle(remote)) throw Error('Cloud save is incompatible with this game version.');
    const prior = readDisk();
    if (prior && prior.revision !== expected) throw Error('Another tab changed the local save. Reopen the game before restoring.');
    bundle = clone(remote);
    try {
      localStorage.setItem(diskKey(), JSON.stringify(bundle));
      expected = bundle.revision; dirty = false; report('');
    } catch { dirty = true; report('Cloud save loaded, but device storage is unavailable.'); }
  }
  function adoptGuest(guest) {
    if (!scope || !goodBundle(guest) || bundle?.current) throw Error('Guest save cannot be copied into an occupied account.');
    return persist(clone(guest));
  }
  function archiveLocalAndAccept(remote) {
    const old = bundle?.current;
    // The cloud snapshot stays authoritative; preserve the unsynced current local story as an archive.
    acceptCloud(remote);
    if (old && bundle.current) persist({...bundle, archives:[old, ...bundle.archives].slice(0,5)});
  }
  function keepLocalAgainstRemote(local, remote) {
    if (!goodBundle(local) || !goodBundle(remote)) throw Error('Incompatible save');
    acceptCloud(remote);
    return persist({...clone(local), archives:[remote.current, ...local.archives].slice(0,5)});
  }
  window.NBSave = { refs, resolve, valid, read, write, restore, exportSave, importSave, account, acceptCloud, adoptGuest, archiveLocalAndAccept, keepLocalAgainstRemote, goodBundle, snapshot: () => bundle?.current ? clone(bundle) : null, status: () => status,
    current: () => bundle?.current, history: () => bundle ? [...Object.values(bundle.chapters).reverse(), ...bundle.backups, ...bundle.archives] : [],
    // Test harness must never touch actual player storage.
    testing(fn) { const previous = {bundle, expected, status, sandbox, dirty}; sandbox = true; dirty = false; bundle = blank(); expected = null; try { return fn(); } finally { ({bundle, expected, status, sandbox, dirty} = previous); } }
  };
})();
