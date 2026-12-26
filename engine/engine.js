/* New Beginnings engine — story runner, state, effects, requirements, saves. No DOM code here;
   engine/ui.js renders whatever this asks for through the UI hooks. */
(function () {
  const STATS = ['money', 'energy', 'grades', 'confidence', 'career'];
  const AXES = ['friendship', 'romance', 'trust'];
  const ALIAS = { cash: 'money', smarts: 'grades', charm: 'confidence', network: 'career', careerReputation: 'career' };
  const LABEL = { money: 'Money', energy: 'Energy', grades: 'Academics', confidence: 'Confidence', career: 'Career' };
  const STYLES = {
    classic: { label: 'Classic', blurb: 'Thoughtful & ambitious', add: { grades: 6, career: 4 } },
    confident: { label: 'Confident', blurb: 'Bold & charismatic', add: { confidence: 10 } },
    curious: { label: 'Curious', blurb: 'Spontaneous & adventurous', add: { energy: 6, confidence: 4 } }
  };

  function fresh() {
    const rel = {};
    (window.PEOPLE || []).forEach(id => (rel[id] = { friendship: 0, romance: 0, trust: 0 }));
    return {
      v: 1, name: 'Shan', age: 28, style: 'classic',
      look: { base: 'player' },           /* future: outfit, hair, etc. */
      traits: {},                          /* future: personality sliders */
      stats: { money: 6000, energy: 80, grades: 50, confidence: 50, career: 10 },
      rel, flags: {}, memories: [], chapter: 1, done: [], place: 'airport', picks: 0, locked: 0
    };
  }
  const clone = o => JSON.parse(JSON.stringify(o));
  const clamp = n => Math.max(0, Math.min(100, n));

  /* ---- reading values: 'confidence', 'maya.trust', 'maya' (= friendship), 'money' ---- */
  function val(S, key) {
    key = ALIAS[key] || key;
    if (STATS.includes(key)) return S.stats[key] || 0;
    const [id, ax] = key.split('.');
    if (S.rel[id]) return S.rel[id][ax || 'friendship'] || 0;
    return 0;
  }
  function label(key) {
    key = ALIAS[key] || key;
    if (LABEL[key]) return LABEL[key];
    const [id, ax] = key.split('.');
    const nm = (window.CAST[id] || {}).name || id;
    return `${nm} ${ax ? ax[0].toUpperCase() + ax.slice(1) : 'Friendship'}`;
  }

  /* ---- effects: returns list of changes for the UI ---- */
  function apply(S, add) {
    const out = [];
    for (let [k, v] of Object.entries(add || {})) {
      if (!v) continue;
      k = ALIAS[k] || k;
      if (STATS.includes(k)) {
        const before = S.stats[k];
        S.stats[k] = k === 'money' ? Math.max(0, before + v) : clamp(before + v);
        if (S.stats[k] !== before) out.push({ key: k, label: LABEL[k], d: S.stats[k] - before, rel: false });
      } else {
        const [id, ax = 'friendship'] = k.split('.');
        if (!S.rel[id]) S.rel[id] = { friendship: 0, romance: 0, trust: 0 };
        const before = S.rel[id][ax] || 0;
        S.rel[id][ax] = clamp(before + v);
        if (S.rel[id][ax] !== before) out.push({ key: k, label: label(k), d: S.rel[id][ax] - before, rel: true, id, ax });
      }
    }
    return out;
  }

  /* ---- requirements: { confidence: 55, 'alex.romance': 10, flag: 'x', notFlag: 'y' } ---- */
  function unmet(S, req) {
    const miss = [];
    for (const [k, v] of Object.entries(req || {})) {
      if (k === 'flag') { if (!S.flags[v]) miss.push({ text: req.why || 'Needs an earlier decision' }); continue; }
      if (k === 'notFlag') { if (S.flags[v]) miss.push({ text: req.why || 'Closed by an earlier decision' }); continue; }
      if (k === 'why') continue;
      const have = val(S, k);
      if (have < v) miss.push({ text: `${label(k)} ${v}`, have, need: v, key: k });
    }
    return miss;
  }
  function affordable(S, cost) {
    const miss = [];
    for (const [k, v] of Object.entries(cost || {})) {
      const key = ALIAS[k] || k;
      if ((S.stats[key] || 0) < v) miss.push({ text: key === 'money' ? `S$${v}` : `${LABEL[key]} ${v}`, key });
    }
    return miss;
  }
  function cond(S, expr) {
    if (typeof expr === 'object') return unmet(S, expr).length === 0;
    try { return !!Function('S', 'v', 'return (' + expr + ')')(S, k => val(S, k)); } catch (e) { console.warn('cond', expr, e); return false; }
  }

  /* ---- skill check: deterministic so replays are fair; luck nudges by flags ---- */
  function check(S, spec) {
    const keys = Array.isArray(spec.stat) ? spec.stat : [spec.stat];
    const score = Math.round(keys.reduce((a, k) => a + val(S, k), 0) / keys.length) + (spec.bonus || 0);
    return { pass: score >= spec.dc, score, dc: spec.dc, label: keys.map(label).join(' + ') };
  }

  /* ---- runner ---- */
  const G = {
    S: fresh(), save: null, frames: [], pending: null, scene: null, ui: null, story: { ch: {} },
    STATS, AXES, LABEL, STYLES, val, label, unmet, affordable, cond, check, clone,
    add(n, c) { this.story.ch[n] = c; },
    newGame(opts) {
      this.S = fresh();
      Object.assign(this.S, { name: opts.name || 'Shan', age: opts.age || 28, style: opts.style || 'classic' });
      apply(this.S, (STYLES[this.S.style] || {}).add);
      this.save = { S: null, pos: null, starts: {} };
      this.pending = null; this.saveReason = 'new';
    },
    startChapter(n, replay) {
      const ch = this.story.ch[n];
      if (!ch) return false;
      this.save = this.save || { starts: {} };
      this.save.starts = this.save.starts || {};
      if (replay && this.save.starts[n]) {
        this.S = clone(this.save.starts[n]);
        this.save.starts = Object.fromEntries(Object.entries(this.save.starts).filter(([k]) => +k <= n));
        this.saveReason = 'replay';
      }
      this.S.chapter = n;
      if (!replay || !this.save.starts[n]) this.save.starts[n] = clone(this.S);
      this.chStart = clone(this.S);
      this.load(ch.start);
      return true;
    },
    load(id) {
      const ch = this.story.ch[this.S.chapter];
      if (!ch.scenes[id]) { console.warn('missing scene', id); return; }
      this.pending = null; this.scene = id; this.frames = [{ steps: ch.scenes[id], i: 0 }];
    },
    checkpoint(reason) {
      if (!this.frames.length || !this.scene) return false;
      const detail = window.NBSave.refs(this.S.chapter, this.frames, this.pending);
      this.save = { version: 2, savedAt: new Date().toISOString(), S: clone(this.S),
        pos: { ch: this.S.chapter, scene: this.scene, i: this.frames[0].i },
        starts: this.save?.starts || {}, chStart: this.chStart, ...detail };
      const saved = window.NBSave.write(this.save, reason || this.saveReason);
      this.saveReason = null;
      return saved;
    },
    readSave() { return window.NBSave.read(); },
    legacyProfile() {
      try { const x = JSON.parse(localStorage.getItem('newBeginningsSave') || 'null'); return x ? { name: x.name, age: x.age, style: x.style } : null; } catch (e) { return null; }
    },
    resume(sv) {
      if (!window.NBSave.valid(sv)) return false;
      this.saveReason = null; this.pending = null;
      this.save = clone(sv); this.S = clone(sv.S); this.chStart = sv.chStart || clone(sv.S);
      // New cast members can be added after a save was made.
      (window.PEOPLE || []).forEach(id => { if (!this.S.rel[id]) this.S.rel[id] = { friendship: 0, romance: 0, trust: 0 }; });
      if (!sv.pos.scene) return this.startChapter(sv.pos.ch, false);
      this.scene = sv.pos.scene;
      if (sv.version === 2) {
        const detail = window.NBSave.resolve(sv);
        this.frames = detail.frames; this.pending = detail.pending;
      } else this.frames = [{ steps: this.story.ch[this.S.chapter].scenes[this.scene], i: sv.pos.i }];
      return true;
    },
    showPending() {
      if (!this.pending) return this.run();
      return this.present(this.pending);
    },
    present(s) {
      const ui = this.ui;
      if (s.choice) return ui.choice(s, this.options(s.choice));
      if (s.plan) return ui.plan(s.plan, s.plan.options.map(o => ({ o, miss: unmet(this.S, o.req).concat(affordable(this.S, o.cost)) })));
      if (s.week) return ui.week(s.week, s.week.options.filter(o => !o.if || cond(this.S, o.if)).map(o => ({ o, miss: unmet(this.S, o.req).concat(affordable(this.S, o.cost)) })));
      if (s.fade) return ui.fade(s.fade);
      if (s.sms) return ui.sms(s);
      return ui.line(s);
    },
    effects(add) { const ch = apply(this.S, add); if (ch.length) this.ui.changes(ch); return ch; },
    /* advance until a step needs the player */
    run() {
      const ui = this.ui;
      this.pending = null;
      for (let guard = 0; guard < 5000; guard++) {
        const fr = this.frames[this.frames.length - 1];
        if (!fr) return;
        if (fr.i >= fr.steps.length) { this.frames.pop(); if (!this.frames.length) return this.endChapter(); continue; }
        const s = fr.steps[fr.i++];
        if (s.place) { this.S.place = s.place; ui.place(s.place); }
        if (s.set) Object.assign(this.S.flags, s.set);
        if (s.run) { try { Function("S", s.run)(this.S); } catch (e) { console.warn("run", s.run, e); } }
        if (s.inc) this.inc(s.inc);
        if (s.add) this.effects(s.add);
        this.remember(s.memory);
        if (s.toast) ui.toast(s.toast);
        if (s.check) {
          const r = check(this.S, s.check);
          ui.checkResult(r, s.check);
          const br = r.pass ? s.check.pass : s.check.fail;
          if (br && br.length) this.frames.push({ steps: br, i: 0 });
          continue;
        }
        if ('if' in s) {
          const ok = cond(this.S, s.if);
          if (s.go) { if (ok) this.load(s.go); continue; }
          const br = ok ? s.then : s.else;
          if (br && br.length) this.frames.push({ steps: br, i: 0 });
          continue;
        }
        if (s.go) { this.load(s.go); continue; }
        if (s.end) return this.endChapter();
        if (s.choice || s.plan || s.week || s.fade || s.sms || s.n != null || s.c || s.me != null || s.th != null) {
          this.pending = s;
          if (s.choice) this.noteLocked(this.options(s.choice).filter(x => x.miss.length).length);
          this.checkpoint();
          return this.present(s);
        }
      }
    },
    options(list) {
      return list.filter(o => !o.if || cond(this.S, o.if)).map(o => ({ o, idx: list.indexOf(o), miss: unmet(this.S, o.req).concat(affordable(this.S, o.cost)) }));
    },
    pick(o) {
      this.S.picks++;
      if (o.cost) this.effects(Object.fromEntries(Object.entries(o.cost).map(([k, v]) => [k, -v])));
      if (o.set) Object.assign(this.S.flags, o.set);
      if (o.inc) this.inc(o.inc);
      if (o.run) { try { Function("S", o.run)(this.S); } catch (e) { console.warn("run", o.run, e); } }
      if (o.add) this.effects(o.add);
      this.remember(o.memory);
      if (o.go) this.load(o.go);
      else if (o.then && o.then.length) this.frames.push({ steps: o.then, i: 0 });
      this.run();
    },
    /* weekly schedule: counts = [{o, n}] — effects scale with slots spent, scenes play once per activity */
    weekDone(counts) {
      const steps = [], total = {};
      const sum = (obj, m) => Object.entries(obj || {}).forEach(([k, v]) => (total[k] = (total[k] || 0) + v * m));
      counts.forEach(({ o, n }) => {
        if (!n) return;
        sum(o.cost, -n); sum(o.add, n);
        if (o.set) Object.assign(this.S.flags, o.set);
        if (o.id) this.S.flags['wk_' + o.id] = n;
        if (o.then) steps.push(...o.then);
      });
      this.effects(total); /* one net change per stat, so the week shows one set of toasts */
      this.S.picks += 1;
      if (steps.length) this.frames.push({ steps, i: 0 });
      this.run();
    },
    planDone(chosen) {
      const steps = [];
      chosen.forEach(o => {
        if (o.cost) this.effects(Object.fromEntries(Object.entries(o.cost).map(([k, v]) => [k, -v])));
        if (o.set) Object.assign(this.S.flags, o.set);
        if (o.inc) this.inc(o.inc);
        if (o.add) this.effects(o.add);
        this.remember(o.memory);
        if (o.then) steps.push(...o.then);
      });
      this.S.picks += chosen.length;
      if (steps.length) this.frames.push({ steps, i: 0 });
      this.run();
    },
    noteLocked(n) { this.S.locked += n; },
    inc(k) { [].concat(k).forEach(f => (this.S.flags[f] = (this.S.flags[f] || 0) + 1)); },
    remember(m) { if (m && !this.S.memories.find(x => x.id === m.id)) { this.S.memories.push({ ...m, ch: this.S.chapter }); this.ui.memory(m); } },
    endChapter() {
      const n = this.S.chapter;
      if (!this.S.done.includes(n)) this.S.done.push(n);
      const before = this.chStart || this.S;
      this.S.chapter = n + 1;
      this.pending = null; this.frames = []; this.scene = null;
      this.save = { version: 2, savedAt: new Date().toISOString(), S: clone(this.S), pos: { ch: n + 1, scene: null, i: 0 }, starts: this.save?.starts || {} };
      window.NBSave.write(this.save, 'chapter');
      this.ui.end(n, before, this.S);
    }
  };
  window.NB = G;
  window.STORY = { add: (n, c) => G.add(n, c), scenes: (n, sc) => Object.assign(G.story.ch[n].scenes, sc) };
})();

