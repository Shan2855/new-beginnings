/* Stakes upgrade (Chapters 5–10) — save compatibility and branch coverage. Offline fixtures only.
   1. A Chapter 4 boundary save from the pre-upgrade build plays the upgraded Chapters 5–10; Ch1–4 checkpoints stay identical.
   2. For every chapter 5–10, a save made MID-chapter by the pre-upgrade build (inside a legacy scene graph) resumes
      with identical state and pending step, finishes that chapter on the legacy graph, then continues through the
      upgraded later chapters to the season sentinel (chapter 11, done 1–10).
   3. Every upgraded chapter starts in its new graph from a boundary save.
   4. Cold reloads never change outcomes: the same seeded journey with and without reloads ends in identical state
      (so payments and one-off effects are never applied twice).
   5. Coverage: lint 1–10, seeded and squeezed journeys, all employers, relationship states and all six endings. */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const ALL = [...fs.readFileSync('play.html', 'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map(m => m[1]).filter(p => !['engine/ui.js', 'engine/cloud.js', 'engine/cloud-config.js', 'vendor/supabase.js'].includes(p));
const UPGRADE = /^story\/ch(?:[5-9]|10)_(?:stakes|u)[\w]*\.js$/;
const KEY = 'nb_engine_v2', json = o => JSON.stringify(o), LAST = 10;
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const warnings = [];
function boot(disk, legacy, seed = 1) {
  const c = vm.createContext({ console: { log() {}, warn: (...a) => warnings.push(a.join(' ')), error: (...a) => warnings.push(a.join(' ')) },
    localStorage: { getItem: k => disk.get(k) ?? null, setItem: (k, v) => disk.set(k, v) } });
  c.window = c;
  for (const p of ALL) { if (legacy && UPGRADE.test(p)) continue; vm.runInContext(fs.readFileSync(p, 'utf8'), c, { filename: p }); }
  vm.runInContext(fs.readFileSync('tests/playthrough.js', 'utf8'), c);
  const G = c.NB, r = rng(seed); let next = null, end = null;
  const pick = a => a[Math.floor(r() * a.length)];
  G.ui = { place() {}, toast() {}, memory() {}, changes() {}, checkResult() {},
    line() { next = () => G.run(); }, sms() { next = () => G.run(); }, fade() { next = () => G.run(); },
    choice(s, opts) { const ok = opts.filter(o => !o.miss.length); assert.ok(ok.length, 'no feasible choice in ' + G.scene); next = () => G.pick(pick(ok).o); },
    plan(p, opts) { const ok = opts.filter(o => !o.miss.length).map(o => o.o); next = () => G.planDone(ok.slice(0, p.pick || 1)); },
    week(w, opts) { next = () => { let left = w.slots; const counts = opts.map(x => { const n = x.miss.length ? 0 : Math.min(left, x.o.max || w.slots); left -= n; return { o: x.o, n }; }); assert.equal(left, 0, 'week not fillable in ' + G.scene); G.weekDone(counts); }; },
    end(n) { end = n; next = null; } };
  return { c, G, r, next() { assert.ok(next, 'stalled in ' + G.scene); const f = next; next = null; f(); }, ended: () => end, reset() { end = null; } };
}
/* drive chapter n to its end; reloadEvery>0 cold-boots a fresh app from disk every k taps (rng state carried over) */
function finishChapter(app, n, disk, legacy, reloadEvery = 0) {
  let taps = 0;
  while (app.ended() !== n && taps++ < 12000) {
    if (reloadEvery && taps % reloadEvery === 0) {
      const fresh = boot(disk, legacy); fresh.r = app.r;
      const before = json(app.G.S);
      assert.ok(fresh.G.resume(fresh.G.readSave()), 'cold resume failed in ch' + n);
      assert.equal(json(fresh.G.S), before, 'state changed on reload in ch' + n);
      Object.assign(fresh, { r: app.r }); fresh.G.ui = app.G.ui; // keep the same deterministic picker
      fresh.G.ui = rebindUi(fresh, app); fresh.G.showPending(); app = fresh;
    }
    app.next();
  }
  assert.equal(app.ended(), n, 'chapter ' + n + ' did not finish (stuck in ' + app.G.scene + ')');
  return app;
}
/* the stub UI closes over its own G; after a reload, rebuild it around the new engine but keep the old rng */
function rebindUi(fresh, old) {
  const G = fresh.G, r = old.r; let state = { next: null, end: null };
  const pick = a => a[Math.floor(r() * a.length)];
  fresh.next = () => { assert.ok(state.next, 'stalled in ' + G.scene); const f = state.next; state.next = null; f(); };
  fresh.ended = () => state.end; fresh.reset = () => { state.end = null; };
  return { place() {}, toast() {}, memory() {}, changes() {}, checkResult() {},
    line() { state.next = () => G.run(); }, sms() { state.next = () => G.run(); }, fade() { state.next = () => G.run(); },
    choice(s, opts) { const ok = opts.filter(o => !o.miss.length); assert.ok(ok.length, 'no feasible choice in ' + G.scene); state.next = () => G.pick(pick(ok).o); },
    plan(p, opts) { const ok = opts.filter(o => !o.miss.length).map(o => o.o); state.next = () => G.planDone(ok.slice(0, p.pick || 1)); },
    week(w, opts) { state.next = () => { let left = w.slots; const counts = opts.map(x => { const n = x.miss.length ? 0 : Math.min(left, x.o.max || w.slots); left -= n; return { o: x.o, n }; }); assert.equal(left, 0); G.weekDone(counts); }; },
    end(n) { state.end = n; state.next = null; } };
}
function playFrom(app, from, disk, legacy, reloadEvery) {
  for (let n = from; n <= LAST; n++) {
    if (n > from || !app.G.scene) { assert.ok(app.G.resume(app.G.readSave()), 'boundary resume failed before ch' + n); }
    app.reset(); app.G.showPending();
    app = finishChapter(app, n, disk, legacy, reloadEvery);
  }
  return app;
}

/* --- 1. pre-upgrade build makes a Chapter 4 boundary save --- */
const disk0 = new Map();
const old = boot(disk0, true, 4242);
old.G.newGame({ name: 'Legacy tester', age: 28, style: 'classic' });
for (let n = 1; n <= 4; n++) { old.reset(); old.G.startChapter(n); old.G.run(); finishChapter(old, n, disk0, true); }
const boundary = JSON.parse(disk0.get(KEY));
assert.equal(boundary.current.S.chapter, 5); assert.deepEqual(boundary.current.S.done, [1, 2, 3, 4]);

/* upgraded build resumes it, starts in the new graph, plays to the end */
{
  const disk = new Map([[KEY, json(boundary)]]);
  let app = boot(disk, false, 99);
  assert.ok(app.G.resume(app.G.readSave()));
  assert.equal(json(app.G.S), json(boundary.current.S));
  assert.ok(/^u5_/.test(app.G.scene), 'Chapter 5 should start in the upgraded graph, got ' + app.G.scene);
  app = playFrom(app, 5, disk, false, 17);
  const end = JSON.parse(disk.get(KEY));
  assert.equal(end.current.S.chapter, 11); assert.deepEqual([...end.current.S.done].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  for (let n = 1; n <= 4; n++) assert.equal(json(end.chapters[n]), json(boundary.chapters[n]), 'checkpoint ' + n + ' changed');
}

/* --- 2. legacy mid-chapter saves for every chapter 5–10 --- */
const midResults = {};
for (let N = 5; N <= LAST; N++) {
  const disk = new Map([[KEY, json(boundary)]]);
  let app = boot(disk, true, 1000 + N);
  assert.ok(app.G.resume(app.G.readSave()));
  for (let n = 5; n < N; n++) { app.reset(); if (n > 5) assert.ok(app.G.resume(app.G.readSave())); app.G.showPending(); app = finishChapter(app, n, disk, true); }
  if (N > 5) assert.ok(app.G.resume(app.G.readSave()));
  app.reset(); app.G.showPending();
  for (let i = 0; i < 40 && app.ended() !== N; i++) app.next();
  const mid = JSON.parse(disk.get(KEY));
  assert.equal(mid.current.S.chapter, N); assert.ok(mid.current.pos.scene && /^c\d+_/.test(mid.current.pos.scene), 'legacy mid save should be in a legacy scene: ' + mid.current.pos.scene);
  /* new build, new device copy of that save */
  const disk2 = new Map([[KEY, json(mid)]]);
  let up = boot(disk2, false, 2000 + N);
  assert.ok(up.G.resume(up.G.readSave()));
  assert.equal(json(up.G.S), json(mid.current.S), 'mid-ch' + N + ' state changed');
  assert.equal(up.G.scene, mid.current.pos.scene);
  assert.equal(json(up.G.pending), json(app.G.pending), 'mid-ch' + N + ' pending step changed');
  up.reset(); up.G.showPending();
  up = finishChapter(up, N, disk2, false, 23);
  if (N < LAST) up = playFrom(up, N + 1, disk2, false, 0);
  const fin = JSON.parse(disk2.get(KEY)).current;
  assert.equal(fin.S.chapter, 11); assert.ok(fin.S.flags.c10_complete && fin.S.flags.c10_ending);
  midResults[N] = mid.current.pos.scene;
}

/* --- 3 & 4. boundary starts and reload determinism on the upgraded build --- */
function journey(seed, reloadEvery) {
  const disk = new Map([[KEY, json(boundary)]]);
  let app = boot(disk, false, seed);
  assert.ok(app.G.resume(app.G.readSave()));
  const starts = {};
  for (let n = 5; n <= LAST; n++) {
    if (n > 5) assert.ok(app.G.resume(app.G.readSave()));
    starts[n] = app.G.scene; app.reset(); app.G.showPending();
    app = finishChapter(app, n, disk, false, reloadEvery);
  }
  return { S: JSON.parse(disk.get(KEY)).current.S, starts };
}
for (const seed of [11, 12, 13]) {
  const a = journey(seed, 0), b = journey(seed, 9);
  assert.equal(json(b.S), json(a.S), 'reloads changed the outcome for seed ' + seed);
  for (let n = 5; n <= LAST; n++) assert.ok(/^u\d+_/.test(a.starts[n]), 'chapter ' + n + ' did not start in the upgraded graph: ' + a.starts[n]);
}

/* --- 5. coverage on the upgraded build --- */
const app = boot(new Map(), false, 5), T = app.c.NBTEST;
for (let n = 1; n <= LAST; n++) assert.deepEqual(Array.from(T.lint(n)), [], 'lint ch' + n);
const endings = {}, jobs = {}, rels = {}, dec = {};
const tally = (o, k) => { o[k] = (o[k] || 0) + 1; };
const run = (seed, prep) => { const r = T.play(seed, LAST, prep); assert.deepEqual(Array.from(r.errors), [], 'seed ' + seed); tally(endings, r.flags.c10_ending); tally(jobs, r.flags.c6_job); tally(rels, r.flags.relationship); return r; };
for (let i = 1; i <= 40; i++) run(i * 7919);
for (let i = 1; i <= 15; i++) run(i * 104729, T.squeeze);
for (const who of ['maya', 'alex', 'sophia']) {
  const partner = Object.assign(() => {}, { each(S, r, c) { if (c === 4) { S.flags.relationship = 'dating'; S.flags.date_with = who; S.rel[who].romance = Math.max(S.rel[who].romance, 55); S.rel[who].trust = Math.max(S.rel[who].trust, 40); } } });
  for (let i = 1; i <= 12; i++) run(i * 2654435 + 7, partner);
}
for (const job of ['sp', 'ib', 'ai', 'tech', 'pp', 'hawkr', 'hold', 'none']) {
  const hired = Object.assign(() => {}, { each(S, r, c) { if (c === 4) { S.flags.internship = job; S.flags.intern_pay = { sp: 9500, ib: 11500, ai: 8000, tech: 10000, pp: 12000, hawkr: 0 }[job] || 0; } } });
  for (let i = 1; i <= 4; i++) run(i * 31337 + job.length, hired);
}
for (let n = 5; n <= LAST; n++) { const d = []; for (let i = 1; i <= 10; i++) d.push(T.play(i * 6151, n).decisions); dec[n] = [Math.min(...d), Math.max(...d)]; }
for (const e of ['career', 'startup', 'love', 'home', 'scholar', 'hopeful']) assert.ok(endings[e], 'ending never reached: ' + e + ' ' + json(endings));
const real = warnings.filter(w => !/NBTEST ready/.test(w));
assert.deepEqual(real, [], 'engine warnings: ' + real.slice(0, 5).join(' | '));
console.log('PASS: pre-upgrade Ch4 save → upgraded Ch5–10, Ch1–4 checkpoints unchanged; legacy mid-chapter saves resume for chapters 5–10 ' + json(midResults) + '; every chapter starts in its upgraded graph; reload determinism (3 seeds × 6 chapters); lint 1–10 clean; endings ' + json(endings) + '; jobs ' + json(jobs) + '; relationships ' + json(rels) + '; decisions per chapter ' + json(dec));
