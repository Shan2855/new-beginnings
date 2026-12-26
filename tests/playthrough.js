/* Playthrough tests. Open play.html#test, then in the console: NBTEST.all() (or NBTEST.lint(), NBTEST.run(n)).
   Runs headless against the engine with a stub UI; the player's real save is backed up and restored. */
(function () {
  const G = window.NB;
  function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

  function lint(n = 1) {
    const ch = G.story.ch[n], errs = [], seen = new Set([ch.start]);
    const walk = (steps, where) => (steps || []).forEach((s, i) => {
      const at = `${where}[${i}]`;
      if (s.go) { if (!ch.scenes[s.go]) errs.push(`${at}: go '${s.go}' missing`); seen.add(s.go); }
      if (s.place && !window.PLACES[s.place]) errs.push(`${at}: place '${s.place}' missing`);
      if (s.c && !window.CAST[s.c]) errs.push(`${at}: cast '${s.c}' missing`);
      if (s.sms && s.sms !== 'me' && !window.CAST[s.sms]) errs.push(`${at}: sms '${s.sms}' missing`);
      walk(s.then, at + '.then'); walk(s.else, at + '.else');
      if (s.check) { walk(s.check.pass, at + '.pass'); walk(s.check.fail, at + '.fail'); }
      (s.choice || []).forEach((o, k) => { if (o.go) { if (!ch.scenes[o.go]) errs.push(`${at}.opt${k}: go '${o.go}' missing`); seen.add(o.go); } walk(o.then, `${at}.opt${k}`); });
      ((s.plan && s.plan.options) || []).forEach((o, k) => walk(o.then, `${at}.plan${k}`));
      ((s.week && s.week.options) || []).forEach((o, k) => walk(o.then, `${at}.week${k}`));
    });
    Object.entries(ch.scenes).forEach(([id, steps]) => walk(steps, id));
    Object.keys(ch.scenes).forEach(id => { if (!seen.has(id)) errs.push(`scene '${id}' unreachable`); });
    return errs;
  }

  function play(seed, n = 1, prep) {
    const r = rng(seed), pickOne = a => a[Math.floor(r() * a.length)];
    let next = null, done = false, steps = 0, lines = 0;
    const log = { seed, path: [], errors: [], words: 0 };
    const real = G.ui;
    G.ui = {
      place() {}, toast() {}, memory() {}, changes() {}, checkResult(res, s) { log.path.push(`${s.label || res.label}:${res.pass ? 'pass' : 'fail'}`); },
      line(s) { lines++; log.words += String(s.t ?? s.n ?? s.me ?? s.th ?? '').split(/\s+/).length; next = () => G.run(); },
      sms(s) { lines++; log.words += String(s.t).split(/\s+/).length; next = () => G.run(); },
      fade() { next = () => G.run(); },
      choice(s, opts) {
        const ok = opts.filter(x => !x.miss.length);
        if (!ok.length) { log.errors.push(`no open option in ${G.scene}`); next = null; return; }
        next = () => { const x = pickOne(ok); log.path.push(`${G.scene}#${x.idx}`); G.pick(x.o); };
      },
      plan(p, opts) {
        const ok = opts.filter(x => !x.miss.length).map(x => x.o), chosen = [];
        while (chosen.length < Math.min(p.pick || 1, ok.length)) { const o = pickOne(ok); if (!chosen.includes(o)) chosen.push(o); }
        next = () => G.planDone(chosen);
      },
      week(w, opts) {
        const n = opts.map(() => 0); let left = w.slots, guard = 0;
        while (left && guard++ < 500) { const k = Math.floor(r() * opts.length), x = opts[k]; if (x.miss.length || n[k] >= Math.min(x.o.max || w.slots, w.slots)) continue; n[k]++; left--; }
        if (left) log.errors.push(`week not fillable in ${G.scene}`);
        next = () => G.weekDone(opts.map((x, k) => ({ o: x.o, n: n[k] })));
      },
      end() { done = true; next = null; }
    };
    try {
      G.newGame({ name: 'Tester', age: 28, style: pickOne(Object.keys(G.STYLES)) });
      if (prep) prep(G.S, r);
      /* play every earlier chapter first so carry-over flags are real; measure only chapter n */
      for (let c = 1; c <= n; c++) {
        if (c === n) { lines = 0; log.words = 0; log.path = []; }
        done = false; steps = 0;
        if (prep && prep.each) prep.each(G.S, r, c);
        G.startChapter(c); G.run();
        while (next && steps++ < 6000) { const f = next; next = null; f(); }
        if (!done) { log.errors.push(`ch${c}: did not reach the end (stopped in ${G.scene})`); break; }
      }
    } catch (e) { log.errors.push(e.stack || String(e)); }
    G.ui = real;
    log.lines = lines; log.minutes = Math.round(log.words / 200 + log.path.length * 0.15);
    const F = G.S.flags;
    log.night = n === 10 ? F.c10_ending : n === 9 ? F.c9_offer : n === 8 ? F.c8_trip : n === 7 ? F.c7_promise : n === 6 ? F.c6_job : n === 5 ? F.c5_midterm : n === 4 ? F.c4_night : n === 3 ? F.ch3_end : n === 2 ? F.ch2_end : F.ch1_night; log.decisions = log.path.filter(x => x.includes('#')).length; log.kiss = !!(n === 3 ? F.ch3_kiss : n === 2 ? F.ch2_kiss : F.ch1_kiss); log.stats = { ...G.S.stats }; log.memories = G.S.memories.length;
    log.flags = F;
    return log;
  }

  function safePlay(...args) {
    const snapshot = {};
    ['S','save','frames','scene','pending','ui','chStart','saveReason'].forEach(k => snapshot[k] = G[k]);
    try { return window.NBSave.testing(() => play(...args)); } finally { Object.assign(G, snapshot); }
  }
  function run(count = 40, n = 1, prep) {
    const runs = []; for (let i = 1; i <= count; i++) runs.push(safePlay(i * 7919, n, prep));
    const fails = runs.filter(x => x.errors.length);
    const tally = k => runs.reduce((a, x) => ((a[x[k]] = (a[x[k]] || 0) + 1), a), {});
    return {
      runs: count, failed: fails.length, firstErrors: fails.slice(0, 3).map(x => ({ seed: x.seed, errors: x.errors })),
      nights: tally('night'), kisses: runs.filter(x => x.kiss).length,
      lines: [Math.min(...runs.map(x => x.lines)), Math.max(...runs.map(x => x.lines))],
      minutes: [Math.min(...runs.map(x => x.minutes)), Math.max(...runs.map(x => x.minutes))],
      money: [Math.min(...runs.map(x => x.stats.money)), Math.max(...runs.map(x => x.stats.money))],
      decisions: [Math.min(...runs.map(x => x.decisions)), Math.max(...runs.map(x => x.decisions))]
    };
  }

  /* Squeeze: from Chapter 5 on, start each chapter broke and exhausted, to prove low-stat routes never dead-end. */
  const squeeze = Object.assign(() => {}, { each(S, r, c) { if (c >= 5) { S.stats.money = Math.min(S.stats.money, 40); S.stats.energy = Math.min(S.stats.energy, 12); S.stats.confidence = Math.min(S.stats.confidence, 30); } } });
  function all() {
    const out = {};
    for (let n = 1; n <= 10; n++) if (G.story.ch[n]) { out['lint' + n] = lint(n); out['ch' + n] = run(n >= 5 ? 30 : 60, n); }
    return out;
  }
  window.NBTEST = { lint, play: safePlay, run, squeeze, all };
  console.log('NBTEST ready: NBTEST.all()');
})();

