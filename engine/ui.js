/* New Beginnings — UI: renders what engine/engine.js asks for. */
(function () {
  const G = window.NB, $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = s => String(s ?? '').replace(/\{name\}/g, G.S.name);
  const money = n => 'S$' + Math.round(n).toLocaleString();
  const LOCK = '<svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>';
  let mode = 'title', typing = null, curFig = null, bgFlip = false, curPlace = null, phoneWho = null;

  /* ---------- art ---------- */
  const dims = new Map();
  function info(url) {
    if (!dims.has(url)) dims.set(url, new Promise(r => { const im = new Image(); im.onload = () => r({ w: im.naturalWidth, h: im.naturalHeight }); im.onerror = () => r(null); im.src = url; }));
    return dims.get(url);
  }
  function artOf(id, e) {
    const c = window.CAST[id === 'me' ? 'player' : id];
    if (!c || !c.art) return null;
    return c.art[e] || c.art.neutral;
  }
  function srcOf(a) { return a.file || window.SHEETS[a.sheet].file; }
  /* paints a sprite (whole figure) into el */
  async function paint(el, a) {
    const url = srcOf(a), d = await info(url);
    if (!d) { el.style.backgroundImage = 'none'; return; }
    el.style.backgroundImage = `url("${url}")`;
    if (a.file) { el.style.aspectRatio = d.w / d.h; el.style.backgroundSize = '100% 100%'; el.style.backgroundPosition = '50% 100%'; return; }
    const sh = window.SHEETS[a.sheet], [cx, cy] = a.cell;
    el.style.aspectRatio = (d.w / sh.cols) / (d.h / sh.rows);
    el.style.backgroundSize = `${sh.cols * 100}% ${sh.rows * 100}%`;
    el.style.backgroundPosition = `${sh.cols > 1 ? cx / (sh.cols - 1) * 100 : 0}% ${sh.rows > 1 ? cy / (sh.rows - 1) * 100 : 0}%`;
  }
  /* head-and-shoulders crop for thumbnails */
  async function thumb(el, a) {
    const url = srcOf(a), d = await info(url);
    if (!d) return;
    const cols = a.file ? 1 : window.SHEETS[a.sheet].cols, rows = a.file ? 1 : window.SHEETS[a.sheet].rows;
    const [cx, cy] = a.cell || [0, 0], k = cols * 2.6, bw = k * 72, bh = bw * d.h / d.w;
    const fx = (cx + 0.5) / cols, fy = (cy + 0.2) / rows;
    const ox = Math.max(0, Math.min(bw - 72, fx * bw - 36)), oy = Math.max(0, Math.min(bh - 72, fy * bh - 36));
    el.style.backgroundImage = `url("${url}")`; el.style.backgroundSize = `${bw}px ${bh}px`; el.style.backgroundPosition = `-${ox}px -${oy}px`;
  }
  async function paintPlace(tile, tint, id) {
    const p = window.PLACES[id] || window.PLACES.city, sh = window.SHEETS[p.sheet], url = p.file || sh.file, d = await info(url);
    if (!d) return;
    const r = p.file ? d.w / d.h : (d.w / sh.cols) / (d.h / sh.rows);
    tile.style.backgroundImage = `url("${url}")`;
    tile.style.width = `max(100cqw, calc(100cqh * ${r}))`; tile.style.aspectRatio = r;
    if (p.file) { tile.style.backgroundSize = '100% 100%'; tile.style.backgroundPosition = '0 0'; }
    else { const [cx, cy] = p.cell; tile.style.backgroundSize = `${sh.cols * 100}% ${sh.rows * 100}%`; tile.style.backgroundPosition = `${sh.cols > 1 ? cx / (sh.cols - 1) * 100 : 0}% ${sh.rows > 1 ? cy / (sh.rows - 1) * 100 : 0}%`; }
    tile.style.filter = p.blur ? `blur(${p.blur}px) brightness(.9)` : '';
    if (tint) tint.className = 'tint ' + (p.tint || '');
  }

  /* ---------- HUD ---------- */
  function hud() {
    const S = G.S, ch = window.SEASON.chapters[S.chapter - 1] || ['', ''];
    $('chap').innerHTML = `<b>Chapter ${S.chapter} · ${esc(ch[0])}</b><span>${esc((window.PLACES[S.place] || {}).label || '')}</span><small id="cloudHud"></small>`;
    cloudStatus(window.NBCloud?.status() || 'Guest mode');
    $('hMoney').textContent = money(S.stats.money);
    $('hEnergy').firstElementChild.style.width = S.stats.energy + '%';
    $('hEnergy').title = 'Energy ' + S.stats.energy;
  }

  /* ---------- toasts ---------- */
  function toast(html, cls = '', delay = 0) {
    setTimeout(() => { const d = document.createElement('div'); d.className = 'tst ' + cls; d.innerHTML = html; const box = $('toasts'); while (box.children.length >= 4) box.firstElementChild.remove(); box.appendChild(d); setTimeout(() => d.remove(), 2900); }, delay);
  }

  /* ---------- line / dialogue ---------- */
  function typeText(el, text) {
    if (typing) clearInterval(typing.t);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; typing = null; return; }
    let i = 0; el.textContent = '';
    typing = { el, text, t: setInterval(() => { i += 2; el.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(typing.t); typing = null; } }, 15) };
  }
  function finishType() { if (!typing) return false; clearInterval(typing.t); typing.el.textContent = typing.text; typing = null; return true; }
  function showFig(id, e) {
    const a = artOf(id, e), box = $('spr');
    if (!a) return hideFig();
    let fig = box.firstElementChild;
    if (curFig !== id) { box.innerHTML = '<div class="fig in"></div>'; fig = box.firstElementChild; }
    fig.className = 'fig' + (curFig !== id ? ' in' : '') + (e ? ' e-' + e : '');
    if (curFig === id && e) { void fig.offsetWidth; }
    box.classList.remove('out'); curFig = id;
    paint(fig, a);
  }
  function hideFig() { $('spr').classList.add('out'); curFig = null; }
  function clearOverlays() { $('choices').classList.add('hide'); $('plan').classList.add('hide'); $('fade').classList.add('hide'); }
  function phoneOff() { $('phone').classList.add('hide'); $('msgs').innerHTML = ''; phoneWho = null; }

  const UI = {
    place(id) {
      if (id === curPlace) return; curPlace = id;
      const a = $(bgFlip ? 'bgA' : 'bgB'), b = $(bgFlip ? 'bgB' : 'bgA');
      paintPlace(a, $('tint'), id).then(() => { a.style.opacity = 1; b.style.opacity = 0; });
      bgFlip = !bgFlip; hud();
    },
    line(s) {
      clearOverlays(); phoneOff();
      const dlg = $('dlg'), plate = $('plate');
      dlg.classList.remove('hide', 'narr', 'think');
      let text;
      if (s.n != null) { dlg.classList.add('narr'); hideFig(); text = T(s.n); }
      else if (s.th != null) { dlg.classList.add('think'); showFig('me', s.e); plate.innerHTML = `${esc(G.S.name)} <span style="opacity:.6">· thinking</span>`; text = T(s.th); }
      else if (s.me != null) { showFig('me', s.e); plate.innerHTML = `<i style="background:${window.CAST.player.color}"></i>${esc(G.S.name)}`; text = T(s.me); }
      else { const c = window.CAST[s.c] || { name: s.c, color: '#666' }; if (c.art) showFig(s.c, s.e); else hideFig(); plate.innerHTML = `<i style="background:${c.color}"></i>${esc(c.name)}`; text = T(s.t); }
      mode = 'line'; typeText($('txt'), text);
    },
    sms(s) {
      clearOverlays(); $('dlg').classList.add('hide');
      const ph = $('phone'), who = s.sms;
      if (ph.classList.contains('hide')) {
        ph.classList.remove('hide'); phoneWho = who === 'me' ? null : who;
        $('phH').innerHTML = `${esc(phoneWho ? window.CAST[phoneWho]?.name || phoneWho : 'Messages')}<span>${phoneWho === 'mum' ? 'Family' : 'Messages'} · now</span>`;
      } else if (who !== 'me' && !phoneWho) {
        phoneWho = who; $('phH').innerHTML = `${esc(window.CAST[who]?.name || who)}<span>${who === 'mum' ? 'Family' : 'Messages'} · now</span>`;
      } else if (who !== 'me' && phoneWho && who !== phoneWho) { phoneWho = '*'; $('phH').innerHTML = 'Notifications<span>Messages · now</span>'; }
      const b = document.createElement('div');
      b.className = 'bub' + (who === 'me' ? ' me' : '');
      if (phoneWho === '*' && who !== 'me') { const n = document.createElement('b'); n.textContent = window.CAST[who]?.name || who; n.style.color = window.CAST[who]?.color || '#555'; b.appendChild(n); }
      b.appendChild(document.createTextNode(T(s.t)));
      $('msgs').appendChild(b); $('msgs').scrollTop = 1e6;
      mode = 'sms';
    },
    fade(text) {
      clearOverlays(); phoneOff();
      const [main, sub] = T(text).split('|');
      $('fade').innerHTML = `<div>${esc(main)}${sub ? `<em>${esc(sub)}</em>` : ''}</div><div class="hint">Tap to continue</div>`;
      $('fade').classList.remove('hide'); mode = 'fade';
    },
    choice(s, opts) {
      phoneOff(); $('fade').classList.add('hide'); $('dlg').classList.add('hide');
      const el = $('choices'); el.classList.remove('hide');
      el.innerHTML = (s.q ? `<div class="q">${esc(T(s.q))}</div>` : '') + opts.map((x, k) => {
        const o = x.o, lock = x.miss.length;
        const tags = [];
        if (o.tag) tags.push(`<span class="tag">${esc(o.tag)}</span>`);
        if (o.cost) tags.push(`<span class="tag">${Object.entries(o.cost).map(([kk, v]) => kk === 'money' ? '−S$' + v : `−${v} ${G.LABEL[kk] || kk}`).join(' · ')}</span>`);
        if (o.req && !lock) tags.push(`<span class="tag gold">${Object.keys(o.req).filter(k2 => !['why', 'flag', 'notFlag'].includes(k2)).map(k2 => G.label(k2)).join(' · ') || 'Unlocked'}</span>`);
        if (lock) tags.push(`<span class="tag">${LOCK}Needs ${x.miss.map(m => esc(m.text) + (m.have != null ? ` (you ${m.have})` : '')).join(', ')}</span>`);
        return `<button class="opt${lock ? ' lock' : ''}" data-k="${k}" style="animation-delay:${k * 50}ms" ${lock ? 'aria-disabled="true"' : ''}>${esc(T(o.t))}<br>${tags.join('')}</button>`;
      }).join('');
      mode = 'choice';
      el.querySelectorAll('.opt').forEach(b => b.onclick = e => {
        e.stopPropagation();
        if (el.classList.contains('hide')) return; // ignore a second tap on a choice already made
        const x = opts[+b.dataset.k];
        if (x.miss.length) { toast(`Locked — ${esc(x.miss.map(m => m.text).join(', '))}`, 'fail'); return; }
        el.classList.add('hide'); G.pick(x.o);
      });
    },
    plan(p, opts) {
      phoneOff(); $('dlg').classList.add('hide'); hideFig();
      const el = $('plan'), chosen = new Set(), need = Math.min(p.pick || 1, opts.filter(x => !x.miss.length).length);
      const fx = o => { const out = []; Object.entries(o.add || {}).forEach(([k, v]) => out.push(`<i class="${v > 0 ? 'up' : 'dn'}">${esc(G.label(k))} ${v > 0 ? '+' : '−'}${Math.abs(v)}</i>`)); Object.entries(o.cost || {}).forEach(([k, v]) => out.push(`<i class="dn">${k === 'money' ? 'S$ −' + v : esc(G.label(k)) + ' −' + v}</i>`)); return out.join(''); };
      const draw = () => {
        el.innerHTML = `<h2>${esc(T(p.q || 'Plan your time'))}</h2><p class="sub">${esc(T(p.sub || ''))} Choose ${need}.</p><div class="acts">${opts.map((x, k) => `<button class="act${chosen.has(k) ? ' on' : ''}" data-k="${k}" ${x.miss.length ? 'disabled' : ''}><b>${esc(T(x.o.t))}</b><span>${esc(T(x.o.desc || ''))}${x.miss.length ? `<br>${LOCK.replace('<svg', '<svg style="width:12px;height:12px;stroke:#c9b38e;fill:none;stroke-width:2"')} Needs ${esc(x.miss.map(m => m.text).join(', '))}` : ''}</span><span class="fx">${fx(x.o)}</span></button>`).join('')}</div><button class="btn" id="planGo" ${chosen.size === need ? '' : 'disabled style="opacity:.5"'}>Lock in my plan</button>`;
        el.querySelectorAll('.act').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (chosen.has(k)) chosen.delete(k); else if (chosen.size < need) chosen.add(k); else { chosen.delete([...chosen][0]); chosen.add(k); } draw(); });
        $('planGo').onclick = () => { if (chosen.size !== need) return; el.classList.add('hide'); G.planDone([...chosen].map(k => opts[k].o)); };
      };
      draw(); el.classList.remove('hide'); el.scrollTop = 0; mode = 'plan';
    },
    /* weekly schedule: spread N slots across activities (each with a max), effects shown per slot */
    week(w, opts) {
      phoneOff(); $('dlg').classList.add('hide'); hideFig();
      const el = $('plan'), total = w.slots, n = opts.map(() => 0);
      const fx = o => { const out = []; Object.entries(o.add || {}).forEach(([k, v]) => out.push(`<i class="${v > 0 ? 'up' : 'dn'}">${esc(G.label(k))} ${v > 0 ? '+' : '−'}${Math.abs(v)}</i>`)); Object.entries(o.cost || {}).forEach(([k, v]) => out.push(`<i class="dn">${k === 'money' ? 'S$ −' + v : esc(G.label(k)) + ' −' + v}</i>`)); return out.join(''); };
      const used = () => n.reduce((a, b) => a + b, 0);
      const draw = () => {
        const left = total - used();
        el.innerHTML = `<h2>${esc(T(w.q || 'Plan your week'))}</h2><p class="sub">${esc(T(w.sub || ''))}</p>
          <div class="wkbar"><b>${left}</b> of ${total} slots left <span>Effects are per slot</span></div>
          <div class="wk">${opts.map((x, k) => { const max = Math.min(x.o.max || total, total); const lock = x.miss.length; return `<div class="wkrow${n[k] ? ' on' : ''}${lock ? ' lock' : ''}">
            <div class="wkt"><b>${esc(T(x.o.t))}</b><span>${esc(T(x.o.desc || ''))}${lock ? ` · ${LOCK.replace('<svg', '<svg style="width:12px;height:12px;stroke:#c9b38e;fill:none;stroke-width:2"')} Needs ${esc(x.miss.map(m => m.text).join(', '))}` : ''}</span><span class="fx">${fx(x.o)}</span></div>
            <div class="wkc"><button data-k="${k}" data-d="-1" ${!n[k] ? 'disabled' : ''} aria-label="Fewer">−</button><output>${n[k]}${max < total ? `<small>/${max}</small>` : ''}</output><button data-k="${k}" data-d="1" ${lock || n[k] >= max || !left ? 'disabled' : ''} aria-label="More">+</button></div></div>`; }).join('')}</div>
          <button class="btn" id="wkGo" ${left ? 'disabled style="opacity:.5"' : ''}>${left ? `Fill ${left} more slot${left > 1 ? 's' : ''}` : 'Lock in my week'}</button>`;
        el.querySelectorAll('.wkc button').forEach(b => b.onclick = () => { const k = +b.dataset.k; n[k] = Math.max(0, n[k] + +b.dataset.d); const st = el.scrollTop; draw(); el.scrollTop = st; });
        $('wkGo').onclick = () => { if (used() !== total) return; el.classList.add('hide'); G.weekDone(opts.map((x, k) => ({ o: x.o, n: n[k] }))); };
      };
      draw(); el.classList.remove('hide'); el.scrollTop = 0; mode = 'plan';
    },
    checkResult(r, spec) {
      toast(`${esc(spec.label || r.label)} check · ${r.score} vs ${r.dc} · <b>${r.pass ? 'Passed' : 'Failed'}</b>`, r.pass ? 'big' : 'fail');
    },
    saveStatus(message) {
      const el = $('saveInfo');
      if (el && message) el.textContent = message;
      if (message && mode !== 'title' && message !== this.lastSaveWarning) toast(esc(message), 'fail');
      this.lastSaveWarning = message;
    },
    memory(m) { toast(`Memory saved · ${esc(T(m.t))}`, 'big', 300); },
    toast(t) { toast(esc(T(t)), 'big'); },
    changes(list) {
      list.forEach((c, i) => toast(`${esc(c.label)} <span class="${c.d > 0 ? 'up' : 'dn'}">${c.key === 'money' ? (c.d > 0 ? '+' : '−') + money(Math.abs(c.d)).slice(2) : (c.d > 0 ? '+' : '−') + Math.abs(c.d)}</span>`, c.rel ? 'rel' : '', i * 140));
      hud();
    },
    end(n, before, after) {
      mode = 'end'; phoneOff(); clearOverlays(); $('dlg').classList.add('hide'); hideFig(); $('toasts').innerHTML = '';
      const S = after, ch = window.SEASON.chapters[n - 1];
      const rows = G.STATS.map(k => { const d = S.stats[k] - before.stats[k]; return `<div class="delta"><span>${G.LABEL[k]}</span><span class="${d >= 0 ? 'up' : 'dn'}">${k === 'money' ? money(S.stats[k]) : S.stats[k]} ${d ? `(${d > 0 ? '+' : '−'}${k === 'money' ? money(Math.abs(d)).slice(2) : Math.abs(d)})` : ''}</span></div>`; }).join('');
      const rel = window.PEOPLE.map(id => { const a = S.rel[id], b = before.rel[id] || { friendship: 0, romance: 0, trust: 0 }; const parts = G.AXES.map(ax => ({ ax, d: a[ax] - b[ax] })).filter(x => x.d); return parts.length ? `<div class="delta"><span>${esc(window.CAST[id].name)}</span><span>${parts.map(x => `<span class="${x.d > 0 ? 'up' : 'dn'}">${x.ax} ${x.d > 0 ? '+' : '−'}${Math.abs(x.d)}</span>`).join(' · ')}</span></div>` : ''; }).join('');
      const mems = S.memories.filter(m => m.ch === n);
      const seasonComplete = n === window.SEASON.chapters.length;
      const hasNext = !!G.story.ch[n + 1], lk = S.locked - (before.locked || 0);
      sheet(`<h2>${seasonComplete ? "Season 1 complete" : `Chapter ${n} complete`}</h2><p class="lede">${esc(ch[0])} · ${S.picks - (before.picks || 0)} decision${S.picks - (before.picks || 0) === 1 ? "" : "s"} made</p>
        ${lk ? `<div class="callout">You passed ${lk} locked choice${lk > 1 ? 's' : ''} this time. Different relationships, skills and decisions open different paths — replay to find them.</div>` : ''}
        <h3>Where you stand</h3>${rows}
        ${rel ? `<h3>Relationships</h3>${rel}` : ''}
        ${mems.length ? `<h3>Memories</h3>${mems.map(m => `<div class="mem"><b>${esc(T(m.t))}</b><span>${esc(T(m.d || ''))}</span></div>`).join('')}` : ''}
        <div style="display:grid;gap:10px;margin-top:18px">
          ${hasNext ? `<button class="btn" id="eNext">Play Chapter ${n + 1}</button>` : seasonComplete ? `<div class="callout" style="margin:0">Your Season 1 story is complete. Your choices and memories are saved; you can replay a chapter or export a backup.</div>` : `<div class="callout" style="margin:0">Chapter ${n + 1}: ${esc((window.SEASON.chapters[n] || [''])[0])} is in development.</div>`}
          <button class="btn alt" id="eReplay">Replay Chapter ${n}</button>
          <button class="btn alt" id="eSaves">Save &amp; backup</button>
          <button class="btn alt" id="eTitle">Title screen</button></div>`, true);
      if (hasNext) $('eNext').onclick = () => { closeSheet(); begin(n + 1); };
      $('eReplay').onclick = () => { if (confirm('Replay this chapter? Your current progress will be archived.')) { closeSheet(); begin(n, true); } };
      $('eSaves').onclick = () => savePanel();
      $('eTitle').onclick = () => { closeSheet(); title(); };
    }
  };
  G.ui = UI;

  function advance() {
    if (mode === 'line') { if (finishType()) return; G.run(); }
    else if (mode === 'fade' || mode === 'sms') G.run();
  }

  /* ---------- panels ---------- */
  function sheet(html, sticky) { $('panel').innerHTML = html; $('sheet').classList.remove('hide'); $('sheet').dataset.sticky = sticky ? 1 : ''; $('panel').scrollTop = 0; }
  function closeSheet() { $('sheet').classList.add('hide'); }
  const statRow = (lab, v, max, cls = '', txt) => `<div class="st"><span>${lab}</span><div class="bar ${cls}"><i style="width:${Math.min(100, v / max * 100)}%"></i></div><span class="v">${txt ?? v}</span></div>`;
  function panel(which) {
    const S = G.S;
    if (which === 'profile') {
      sheet(`<h2>${esc(S.name)}</h2><p class="lede">Age ${S.age} · ${esc(G.STYLES[S.style]?.label || '')} · SMU MBA · Chapter ${S.chapter}</p>
        ${statRow('Money', Math.min(S.stats.money, 8000), 8000, '', money(S.stats.money))}${['energy', 'grades', 'confidence', 'career'].map(k => statRow(G.LABEL[k], S.stats[k], 100)).join('')}
        <h3>How this works</h3><p class="lede">Energy runs down with late nights and comes back with rest. Some choices cost money or energy. Others only open when a skill or relationship is high enough.</p>
        <button class="btn alt" id="profileSave">Saved games &amp; backups</button><button class="btn alt" data-x>Back to story</button>`);
      $('profileSave').onclick = savePanel;
    } else if (which === 'people') {
      sheet(`<h2>Your people</h2><p class="lede">Friendship, romance and trust are separate. Someone can adore you and still not trust you.</p>
        ${window.PEOPLE.map(id => { const c = window.CAST[id], r = S.rel[id]; return `<div class="person"><div class="thumb" data-thumb="${id}"></div><div><b style="color:#fff3dc">${esc(c.name)}</b><div class="role">${esc(c.role || '')}</div>${statRow('Friendship', r.friendship, 100, '', r.friendship)}${statRow('Romance', r.romance, 100, 'rom', r.romance)}${statRow('Trust', r.trust, 100, 'tru', r.trust)}</div></div>`; }).join('')}
        <button class="btn alt" data-x style="margin-top:14px">Back to story</button>`);
      document.querySelectorAll('[data-thumb]').forEach(el => thumb(el, artOf(el.dataset.thumb, 'neutral')));
    } else if (which === 'journal') {
      sheet(`<h2>Journal</h2><p class="lede">Moments that shaped your story.</p>${S.memories.length ? S.memories.slice().reverse().map(m => `<div class="mem"><b>${esc(T(m.t))}</b><span>Chapter ${m.ch}${m.d ? ' · ' + esc(T(m.d)) : ''}</span></div>`).join('') : '<p class="lede">Nothing yet. Go live a little.</p>'}<button class="btn alt" data-x>Back to story</button>`);
    } else if (which === 'chapters') {
      const sv = G.save || G.readSave(), reached = sv?.S?.chapter || 1, done = sv?.S?.done || [];
      sheet(`<h2>${esc(window.SEASON.title)}</h2><p class="lede">Replay a chapter from its saved starting point. Your current progress will be archived.</p>${window.SEASON.chapters.map(([t, b], i) => { const n = i + 1, has = !!G.story.ch[n], ok = has && n <= reached && !!sv?.starts?.[n]; return `<button class="chap ${done.includes(n) ? 'done' : ok ? '' : 'lock'}" data-ch="${n}" ${ok ? '' : 'disabled'}><div class="no">${n}</div><div><b>${esc(t)}</b><span>${has ? esc(b) : 'In development · ' + esc(b)}</span></div></button>`; }).join('')}<button class="btn alt" id="chapterSave">Saved games &amp; backups</button><button class="btn alt" data-x>Close</button>`);
      $('chapterSave').onclick = savePanel;
      document.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => { if (confirm('Replay this chapter? Your current progress will be archived.')) { closeSheet(); begin(+b.dataset.ch, true); } });
    }
  }

  /* ---------- title & flow ---------- */
  let style = 'classic';
  function title() {
    mode = 'title';
    $('game').classList.add('hide'); $('title').classList.remove('hide');
    paintPlace($('tTile'), null, 'airport');
    paint($('tFig'), artOf('me', 'neutral'));
    const sv = G.readSave(), legacy = window.NBCloud?.player() ? null : G.legacyProfile();
    const prof = sv?.S || legacy;
    if (prof) { $('pName').value = prof.name || 'Shan'; $('pAge').value = prof.age || 28; style = prof.style || style; }
    $('styles').innerHTML = Object.entries(G.STYLES).map(([k, s]) => `<button class="${k === style ? 'on' : ''}" data-s="${k}"><b>${s.label}</b>${s.blurb}</button>`).join('');
    $('styles').querySelectorAll('button').forEach(b => b.onclick = () => { style = b.dataset.s; $('styles').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); });
    $('bCont').classList.toggle('hide', !sv?.S);
    $('bCont').textContent = sv?.S && !G.story.ch[sv.S.chapter] ? 'Replay a chapter' : 'Continue my story';
    $('bStart').textContent = sv?.S ? 'Start a new story' : 'Start my story';
    $('bStart').classList.toggle('alt', !!sv?.S);
    $('saveInfo').textContent = window.NBSave.status() || (sv ? describe(sv) : 'No saved story on this device.');
    cloudStatus(window.NBCloud?.status() || 'Guest mode');
  }
  function openGame() { $('title').classList.add('hide'); $('game').classList.remove('hide'); curPlace = null; curFig = null; }
  function chapterCard(n) {
    const ch = window.SEASON.chapters[n - 1];
    $('dlg').classList.add('hide'); hideFig();
    $('fade').innerHTML = `<div><small>Chapter ${n}</small>${esc(ch[0])}<em>${esc(ch[1])}</em></div><div class="hint">Tap to begin</div>`;
    $('fade').classList.remove('hide'); mode = 'fade';
  }
  function begin(n, replay) {
    openGame();
    if (!G.startChapter(n, replay)) return;
    UI.place(G.S.place || 'airport'); hud(); chapterCard(n); G.checkpoint();
  }
  $('bStart').onclick = () => {
    const sv = G.readSave();
    if (sv?.S && !confirm('Start a new story? Your current save will be archived. Export it first if you want a separate backup.')) return;
    const name = $('pName').value.trim().replace(/[{}<>]/g, '').slice(0, 18) || 'Shan';
    G.newGame({ name, age: Math.max(21, Math.min(45, +$('pAge').value || 28)), style });
    begin(1);
  };
  $('bCont').onclick = () => {
    const sv = G.readSave(); if (!sv?.S) return;
    if (!G.story.ch[sv.S.chapter]) { G.save = sv; G.S = G.clone(sv.S); panel('chapters'); return; }
    openGame();
    if (!G.resume(sv)) { title(); alert('This save could not be opened. Try a backup instead.'); return; }
    if (!sv.pos?.scene) { UI.place(G.S.place); hud(); chapterCard(G.S.chapter); G.checkpoint(); return; }
    UI.place(G.S.place || 'airport'); hud(); G.showPending();
  };
  function describe(sv) {
    const when = sv.savedAt ? new Date(sv.savedAt).toLocaleString() : 'legacy save (time unknown)';
    return `${sv.S.chapter > window.SEASON.chapters.length ? "Season 1 complete" : "Chapter " + sv.S.chapter} · ${sv.S.picks} decisions · ${sv.S.name} · ${when}`;
  }
  function exportOne(sv) {
    try {
      const blob = new Blob([window.NBSave.exportSave(sv)], {type:'application/json'});
      const name = `new-beginnings-ch${sv.S.chapter}-${Date.now()}.json`;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob); link.download = name; link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1500);
    } catch (e) { alert(e.message); }
  }
  function savePanel() {
    const store = window.NBSave, current = store.current() || G.readSave();
    const history = store.history().filter(s => store.valid(s));
    const backups = history.filter((s,i) => history.findIndex(x => x.savedAt === s.savedAt && x.S.picks === s.S.picks && x.pos.scene === s.pos.scene) === i);
    sheet(`<h2>Saved games</h2><p class="lede">${esc(store.status() || (current ? describe(current) : 'No save found.'))}</p>
      <p class="lede">Progress saves automatically to this browser. Sign in on the title screen to sync your account. Download a backup to keep a separate copy.</p>
      <p class="lede" id="saveCloudStatus">${esc(window.NBCloud?.status() || 'Guest mode')}</p>
      ${window.NBCloud?.player() ? '<button class="btn alt" id="retryCloud">Sync with cloud</button>' : ''}
      ${mode !== 'title' && G.frames.length && G.scene ? '<button class="btn" id="saveNow">Save now</button>' : ''}
      ${current ? '<button class="btn alt" id="exportSave">Download current save</button>' : ''}
      <button class="btn alt" id="importSave">Import save file</button><input type="file" id="importFile" accept=".json,application/json" hidden>
      ${backups.length ? '<h3>Checkpoints &amp; previous saves</h3>' : ''}
      ${backups.map((s,i) => `<div class="mem"><b>${esc(describe(s))}</b><button class="btn alt" data-restore="${i}">Restore</button><button class="btn alt" data-export="${i}">Download backup</button></div>`).join('')}
      ${mode !== 'title' ? '<button class="btn alt" id="saveTitle">Return to title</button>' : ''}
      <button class="btn alt" data-x>Close</button>`);
    if ($('saveTitle')) $('saveTitle').onclick=()=>{closeSheet();title();};
    const restore = sv => {
      if (!confirm('Restore this save? Your current game will be archived.')) return;
      try {
        if (!store.restore(sv)) { alert(store.status()); return; }
        closeSheet(); title(); $('bCont').click();
      } catch(e) { alert(e.message); }
    };
    if ($('retryCloud')) $('retryCloud').onclick = async () => {
      if (mode !== 'title') {
        if (window.NBCloud.conflict()) { alert('Please return to the title screen to resolve the two versions. Your local progress is retained.'); return; }
        // In-game: retry only the existing queued upload; don't replace the live engine's state.
        await window.NBCloud.flush(); savePanel(); return;
      }
      await window.NBCloud.retry(true); title(); savePanel();
    };
    if ($('saveNow')) $('saveNow').onclick = () => { G.checkpoint(); savePanel(); };
    if ($('exportSave')) $('exportSave').onclick = () => exportOne(current);
    if (mode === 'end') { $('panel').querySelector('[data-x]').onclick = () => { closeSheet(); title(); }; }
    $('importSave').onclick = () => $('importFile').click();
    $('importFile').onchange = async e => {
      try { const f = e.target.files[0]; if (f) restore(store.importSave(await f.text())); }
      catch (err) { alert(err.message || 'Unable to import save.'); }
    };
    $('panel').querySelectorAll('[data-restore]').forEach(b => b.onclick = () => restore(backups[+b.dataset.restore]));
    $('panel').querySelectorAll('[data-export]').forEach(b => b.onclick = () => exportOne(backups[+b.dataset.export]));
  }
  $('bSaves').onclick = savePanel;
  function cloudStatus(message) {
    for (const id of ['cloudStatus','saveCloudStatus']) if ($(id)) $(id).textContent = message;
    const badge = $('cloudHud');
    if (badge) {
      badge.textContent = !window.NBCloud?.player() ? 'Device save' : message.startsWith('Cloud saved') ? 'Cloud saved ✓' : message.startsWith('Syncing') ? 'Syncing…' : 'Cloud pending';
      badge.title = message;
    }
    if ($('bCloud')) $('bCloud').textContent = window.NBCloud?.player() ? 'Cloud account · signed in' : 'Sign in for cloud saves';
  }
  function cloudPanel() {
    const cloud = window.NBCloud, player = cloud.player();
    if (player) {
      sheet(`<h2>Cloud account</h2><p class="lede">${esc(player.email)}</p><p id="saveCloudStatus" class="lede">${esc(cloud.status())}</p>
        <button class="btn" id="cloudSync">Check cloud save</button>
        <button class="btn alt" id="cloudOut">Sign out</button>
        <button class="btn alt" data-x>Close</button>`);
      $('cloudSync').onclick = async () => { $('cloudSync').disabled=true; try { await cloud.retry(true); title(); cloudPanel(); } catch(e){ alert(e.message); $('cloudSync').disabled=false; } };
      $('cloudOut').onclick = async () => { $('cloudOut').disabled=true; try { if (await cloud.logout()) { closeSheet(); title(); } else $('cloudOut').disabled=false; } catch(e){alert(e.message);$('cloudOut').disabled=false;} };
      return;
    }
    sheet(`<h2>Cloud account</h2><p class="lede">Sign in with the same account on your phone and laptop. Your guest game stays separate until you choose to copy it.</p>
      <label for="cloudEmail">Email</label><input class="cloudInput" id="cloudEmail" type="email" autocomplete="email" placeholder="you@example.com">
      <label for="cloudPass">Password</label><input class="cloudInput" id="cloudPass" type="password" autocomplete="current-password" placeholder="At least 8 characters">
      <p id="cloudAuthMessage" role="status" class="lede"></p>
      <button class="btn" id="cloudIn">Sign in</button><button class="btn alt" id="cloudRegister">Create game account</button>
      <button class="btn alt" data-x>Close</button>`);
    async function auth(register) {
      const email=$('cloudEmail').value.trim(), pass=$('cloudPass').value;
      if (!email || !pass || (register && pass.length<8)) { $('cloudAuthMessage').textContent='Enter your email and password (8+ characters for a new account).'; return; }
      const message=$('cloudAuthMessage');
      $('cloudIn').disabled=$('cloudRegister').disabled=true; message.textContent='Connecting…';
      try {
        if (register && !await cloud.register(email,pass)) { message.textContent='Check your email to confirm your account, then return to this game and sign in.'; $('cloudPass').value=''; return; }
        if (!register) await cloud.login(email,pass);
        closeSheet(); title();
      } catch(e) { message.textContent=e.message || 'Could not sign in.'; }
      finally { if ($('cloudIn')) $('cloudIn').disabled=$('cloudRegister').disabled=false; }
    }
    $('cloudIn').onclick=()=>auth(false); $('cloudRegister').onclick=()=>auth(true);
  }
  $('bCloud').onclick=cloudPanel;
  ['tap', 'dlg', 'phone', 'fade'].forEach(id => $(id).addEventListener('click', advance));
  document.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && mode !== 'title' && !['INPUT', 'BUTTON'].includes(document.activeElement.tagName)) { e.preventDefault(); advance(); } });
  $('bMenu').onclick = () => panel('chapters');
  $('hStats').onclick = () => panel('profile');
  document.querySelectorAll('#nav [data-p]').forEach(b => b.onclick = () => b.dataset.p === 'story' ? closeSheet() : panel(b.dataset.p));
  $('sheet').addEventListener('click', e => { if (e.target.closest('[data-x]') || (e.target.id === 'sheet' && !$('sheet').dataset.sticky)) closeSheet(); });

  window.NBUI = { advance, panel, begin, title, cloudStatus };
  title();
  if (window.NBCloud) {
    const buttons=['bStart','bCont','bSaves','bCloud'].map($);
    buttons.forEach(b=>b.disabled=true);
    window.NBCloud.init().finally(()=>{buttons.forEach(b=>b.disabled=false);title();});
  }
})();

