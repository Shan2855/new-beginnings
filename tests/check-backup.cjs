/* Check a real player's exported backup against this build, OFFLINE and on a copy.
   Usage (repo root):  node tests/check-backup.cjs path/to/new-beginnings-save.json
   Nothing is written back to the file, to the browser or to the cloud: storage is an in-memory Map.
   It verifies that the backup imports, resumes with every stat, relationship, flag, memory and checkpoint
   unchanged, and then plays the rest of the season from that exact state with several seeds. */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const file = process.argv[2];
if (!file) { console.error('Usage: node tests/check-backup.cjs <backup.json>'); process.exit(2); }
const raw = fs.readFileSync(file, 'utf8'), json = o => JSON.stringify(o);
const paths = [...fs.readFileSync('play.html', 'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map(m => m[1]).filter(p => !['engine/ui.js', 'engine/cloud.js', 'engine/cloud-config.js', 'vendor/supabase.js'].includes(p));
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function boot(seed) {
  const disk = new Map(), warn = [];
  const c = vm.createContext({ console: { log() {}, warn: (...a) => warn.push(a.join(' ')), error: (...a) => warn.push(a.join(' ')) },
    localStorage: { getItem: k => disk.get(k) ?? null, setItem: (k, v) => disk.set(k, v) } });
  c.window = c;
  for (const p of paths) vm.runInContext(fs.readFileSync(p, 'utf8'), c, { filename: p });
  const G = c.NB, r = rng(seed); let next = null, end = null;
  G.ui = { place() {}, toast() {}, memory() {}, changes() {}, checkResult() {},
    line() { next = () => G.run(); }, sms() { next = () => G.run(); }, fade() { next = () => G.run(); },
    choice(s, o) { const ok = o.filter(x => !x.miss.length); assert.ok(ok.length, 'no feasible choice in ' + G.scene); next = () => G.pick(ok[Math.floor(r() * ok.length)].o); },
    plan(p, o) { const ok = o.filter(x => !x.miss.length).map(x => x.o); next = () => G.planDone(ok.slice(0, p.pick || 1)); },
    week(w, o) { next = () => { let left = w.slots; G.weekDone(o.map(x => { const n = x.miss.length ? 0 : Math.min(left, x.o.max || w.slots); left -= n; return { o: x.o, n }; })); }; },
    end(n) { end = n; next = null; } };
  return { G, save: c.NBSave, disk, warn, step() { assert.ok(next, 'stalled in ' + G.scene); const f = next; next = null; f(); }, ended: () => end, reset() { end = null; } };
}
const probe = boot(1);
const imported = probe.save.importSave(raw);
const sv = imported.current || imported.save || imported;
const S0 = sv.S;
assert.ok(S0 && S0.stats && S0.rel, 'backup has no story state');
console.log('Backup: ' + S0.name + ', chapter ' + S0.chapter + ', done ' + json(S0.done) + ', ' + S0.picks + ' decisions, S$' + S0.stats.money +
  ', position ' + json(sv.pos) + ', relationship ' + (S0.flags.relationship || 'none') + (S0.flags.date_with ? ' with ' + S0.flags.date_with : '') + ', internship ' + (S0.flags.internship || 'none'));
const results = [];
for (const seed of [1, 2, 3, 4, 5, 6]) {
  const app = boot(seed);
  assert.ok(app.save.restore(app.save.importSave(raw)), 'restore failed');
  const saved = app.G.readSave();
  assert.ok(app.G.resume(saved), 'resume failed');
  /* nothing about the player changed by loading it in this build (new cast members may gain empty meters) */
  for (const k of ['name', 'age', 'style', 'chapter', 'done', 'picks', 'stats', 'flags', 'memories']) assert.equal(json(app.G.S[k]), json(S0[k]), 'changed on load: ' + k);
  for (const [id, v] of Object.entries(S0.rel)) assert.equal(json(app.G.S.rel[id]), json(v), 'relationship changed on load: ' + id);
  const startScene = app.G.scene;
  app.G.showPending();
  let n = app.G.S.chapter, guard = 0;
  while (n <= 10 && guard++ < 60000) {
    if (app.ended() === n) { n++; if (n > 10) break; app.reset(); assert.ok(app.G.resume(app.G.readSave())); app.G.showPending(); continue; }
    app.step();
  }
  const fin = JSON.parse(app.disk.get('nb_engine_v2')).current;
  assert.equal(fin.S.chapter, 11, 'season did not finish'); assert.ok(fin.S.flags.c10_ending);
  for (const [k, v] of Object.entries(S0.flags)) if (!['relationship', 'date_with', 'internship', 'intern_pay'].includes(k)) assert.equal(json(fin.S.flags[k]), json(v), 'earlier decision rewritten: ' + k);
  for (const m of S0.memories) assert.ok(fin.S.memories.some(x => x.id === m.id), 'memory lost: ' + m.id);
  const real = app.warn.filter(w => !/NBTEST/.test(w));
  assert.deepEqual(real, [], 'engine warnings: ' + real.join(' | '));
  results.push({ seed, startScene, ending: fin.S.flags.c10_ending, job: fin.S.flags.c6_job, offer: fin.S.flags.c9_offer, together: fin.S.flags.c9_together, money: fin.S.stats.money });
}
console.log('PASS: backup copy loads unchanged and finishes the season on 6 seeds without touching the original file.');
for (const r of results) console.log('  ' + json(r));
