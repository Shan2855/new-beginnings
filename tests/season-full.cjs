/* Full Season 1: a real pre-expansion Chapter 3 checkpoint resumes and plays Chapters 4–10 with cold reloads,
   portable export/import on a "new device", seeded journeys through Chapter 10, low-money/energy routes, ending
   coverage and lint for every chapter. Isolated in-memory storage only; no cloud or real account access. */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const paths = [...fs.readFileSync('play.html', 'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map(m => m[1]).filter(p => !['engine/ui.js', 'engine/cloud.js', 'engine/cloud-config.js', 'vendor/supabase.js'].includes(p));
const KEY = 'nb_engine_v2', json = o => JSON.stringify(o), LAST = 10;
function boot(disk, legacy = false) {
  const c = vm.createContext({ console, localStorage: { getItem: k => disk.get(k) ?? null, setItem: (k, v) => disk.set(k, v) } });
  c.window = c;
  for (const p of paths) {
    if (legacy && /^story\/ch(?:[4-9]|10)(?:_|\.)/.test(p)) continue;
    vm.runInContext(fs.readFileSync(p, 'utf8'), c, { filename: p });
  }
  vm.runInContext(fs.readFileSync('tests/playthrough.js', 'utf8'), c);
  const G = c.NB; let next = null, end = null, k = 0;
  G.ui = { place() {}, toast() {}, memory() {}, changes() {}, checkResult() {},
    line() { next = () => G.run(); }, sms() { next = () => G.run(); }, fade() { next = () => G.run(); },
    choice(s, opts) { const ok = opts.filter(o => !o.miss.length); assert.ok(ok.length, 'no feasible choice: ' + G.scene); next = () => G.pick(ok[(k++ * 7) % ok.length].o); },
    plan(p, opts) { next = () => G.planDone(opts.filter(o => !o.miss.length).slice(0, p.pick || 1).map(o => o.o)); },
    week(w, opts) { next = () => { let left = w.slots; const counts = opts.map(x => { const n = x.miss.length ? 0 : Math.min(left, x.o.max || w.slots); left -= n; return { o: x.o, n }; }); assert.equal(left, 0, 'week not fillable in ' + G.scene); G.weekDone(counts); }; },
    end(n) { end = n; next = null; } };
  return { c, G, save: c.NBSave, next: () => { assert.ok(next, 'stalled in ' + G.scene); next(); }, ended: () => end, reset() { end = null; } };
}

/* 1. A save made by the pre-expansion build at the end of Chapter 3 */
const disk = new Map();
const old = boot(disk, true);
old.G.newGame({ name: 'Legacy tester', age: 28, style: 'classic' });
for (let n = 1; n <= 3; n++) { old.reset(); old.G.startChapter(n); old.G.run(); let g = 0; while (old.ended() !== n && g++ < 8000) old.next(); assert.equal(old.ended(), n); }
const boundary = JSON.parse(disk.get(KEY));
assert.equal(boundary.current.S.chapter, 4);

/* 2. The expanded build resumes it and plays 4 → 10 with cold reloads every few taps */
let app = boot(disk), reloads = 0;
assert.ok(app.G.resume(app.G.readSave()));
assert.equal(json(app.G.S), json(boundary.current.S), 'Chapter 3 decisions changed on resume');
for (let n = 4; n <= LAST; n++) {
  if (n > 4) { assert.ok(app.G.resume(app.G.readSave())); }
  app.reset(); app.G.run();
  let taps = 0;
  while (app.ended() !== n && taps++ < 9000) {
    if (taps % 13 === 0) {
      const prev = app; app = boot(disk);
      assert.ok(app.G.resume(app.G.readSave()), 'cold resume failed in ch' + n);
      assert.equal(json(app.G.S), json(prev.G.S)); app.G.showPending(); reloads++;
    }
    app.next();
  }
  assert.equal(app.ended(), n, 'chapter ' + n + ' did not finish');
  const raw = JSON.parse(disk.get(KEY));
  assert.equal(raw.current.S.chapter, n + 1);
  for (const [f, v] of Object.entries(boundary.current.S.flags))
    if (!['relationship', 'internship', 'intern_pay', 'date_with'].includes(f)) assert.equal(json(raw.current.S.flags[f]), json(v), 'chapter ' + n + ' rewrote prior flag ' + f);
}
const finalSave = JSON.parse(disk.get(KEY)).current;
assert.equal(finalSave.S.chapter, 11, 'season sentinel must be chapter 11');
assert.deepEqual([...finalSave.S.done].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
assert.equal(finalSave.pos.scene, null);
assert.ok(finalSave.S.flags.c10_complete && finalSave.S.flags.c10_ending);
assert.equal(app.G.story.ch[11], undefined, 'no playable Chapter 11');

/* 3. Portable backup restores on a new device */
const portable = app.save.exportSave(finalSave);
const device = boot(new Map());
assert.ok(device.save.restore(device.save.importSave(portable)));
assert.equal(json(device.G.readSave().S), json(finalSave.S));

/* 4. Lint every chapter, seeded journeys, low-stat journeys, ending coverage */
const T = app.c.NBTEST;
for (let n = 1; n <= LAST; n++) assert.deepEqual(Array.from(T.lint(n)), [], 'lint ch' + n);
const endings = new Set(), decisions = {};
for (let i = 1; i <= 36; i++) {
  const r = T.play(i * 7919, LAST);
  assert.deepEqual(Array.from(r.errors), [], 'seed ' + i);
  assert.equal(r.flags.c10_complete, true); endings.add(r.flags.c10_ending);
}
for (let i = 1; i <= 12; i++) {
  const r = T.play(i * 104729, LAST, T.squeeze);
  assert.deepEqual(Array.from(r.errors), [], 'squeezed seed ' + i);
  endings.add(r.flags.c10_ending);
}
/* A committed relationship from Chapter 4 on can lead to the relationship ending, with any of the three leads. */
for (const who of ['maya', 'alex', 'sophia']) {
  const partner = Object.assign(() => {}, { each(S, r, c) { if (c === 4) { S.flags.relationship = 'dating'; S.flags.date_with = who; S.rel[who].romance = Math.max(S.rel[who].romance, 55); S.rel[who].trust = Math.max(S.rel[who].trust, 40); } } });
  for (let i = 1; i <= 12; i++) { const r = T.play(i * 2654435 + 7, LAST, partner); assert.deepEqual(Array.from(r.errors), [], who + ' seed ' + i); endings.add(r.flags.c10_ending); }
}
for (let n = 5; n <= LAST; n++) {
  const d = []; for (let i = 1; i <= 8; i++) d.push(T.play(i * 31337, n).decisions);
  decisions[n] = [Math.min(...d), Math.max(...d)];
}
assert.ok(endings.size >= 6 && endings.has('love'), 'only ' + endings.size + ' endings reached: ' + [...endings]);
console.log('PASS: Chapter 3 checkpoint → Chapter 10 with ' + reloads + ' cold reloads; season saved as chapter 11 with done 1–10; export/import on a new device; lint 1–10 clean; 84 seeded journeys (12 broke and exhausted, 36 with a partner); endings ' + [...endings].join(', ') + '; decisions per chapter ' + json(decisions));
