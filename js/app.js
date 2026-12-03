(function () {
  'use strict';

  const EXAM = { count: 50, minutes: 45, maxPoints: 150, passPoints: 135 };
  const STORE_KEY = 'cartheory.v1';
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $('#app');
  const QS = window.QUESTIONS;
  const QMAP = Object.fromEntries(QS.map(q => [q.id, q]));
  const CATS = window.CATEGORIES;
  const CATMAP = Object.fromEntries(CATS.map(c => [c.id, c]));

  // ---------- Speicher ----------
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(blank(), JSON.parse(raw));
    } catch (e) { /* Speicher nicht verfügbar */ }
    return blank();
  }
  function blank() { return { stats: {}, exams: [], read: {}, signs: {}, cases: {} }; }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignorieren */ } }
  let state = load();

  // ---------- Farbschema (Auto / Hell / Dunkel) ----------
  const THEME_KEY = 'cartheory.theme';
  const THEMES = { auto: 'Auto', light: 'Hell', dark: 'Dunkel' };
  const THEME_IC = { auto: 'smartphone', light: 'sun', dark: 'moon' };
  const icon = window.icon;
  // Symbole und Farben für Kapitel und Signalgruppen
  const CAT_IC = { ausweis: ['id-card', 'blue'], grund: ['compass', 'violet'], tempo: ['gauge', 'amber'], vortritt: ['split', 'red'],
    signale: ['traffic-cone', 'amber'], ueberholen: ['arrow-left-right', 'blue'], parkieren: ['circle-parking', 'blue'], autobahn: ['route', 'green'],
    alkohol: ['wine', 'violet'], licht: ['snowflake', 'blue'], fahrzeug: ['car', 'green'], technik: ['zap', 'violet'], partner: ['bike', 'green'], unfall: ['siren', 'red'], massnahmen: ['scale', 'violet'] };
  const GRP_IC = { '1': ['triangle-alert', 'red'], '2': ['ban', 'red'], '3': ['triangle', 'amber'], '4': ['info', 'blue'], '5': ['square-plus', 'violet'], '6': ['route', 'green'], '7': ['construction', 'amber'] };
  const chip = (ic, tone, size) => `<span class="ic-chip t-${tone} ${size || ''}">${icon(ic)}</span>`;
  const catChip = (id, size) => { const x = CAT_IC[id] || ['book-open', 'red']; return chip(x[0], x[1], size); };
  const catIc = (id) => icon((CAT_IC[id] || ['book-open'])[0]);
  const grpChip = (id, size) => { const x = GRP_IC[id] || ['signpost', 'red']; return chip(x[0], x[1], size); };
  const grpIc = (id) => icon((GRP_IC[id] || ['search'])[0]);
  const CHEV = `<span class="chev">${icon('chevron-right')}</span>`;
  document.querySelectorAll('[data-ic]').forEach(el => { el.innerHTML = icon(el.dataset.ic); });
  function getTheme() { try { const t = localStorage.getItem(THEME_KEY); return THEMES[t] ? t : 'auto'; } catch (e) { return 'auto'; } }
  function applyTheme(t) {
    const root = document.documentElement;
    if (t === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* ignorieren */ }
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0b0e16' : '#f3f4f8');
    const btn = document.getElementById('themeBtn');
    if (btn) { btn.innerHTML = icon(THEME_IC[t]); btn.title = 'Farbschema: ' + THEMES[t] + ' (tippen zum Wechseln)'; }
  }
  function cycleTheme() { const order = ['auto', 'light', 'dark']; applyTheme(order[(order.indexOf(getTheme()) + 1) % 3]); }
  applyTheme(getTheme());
  document.getElementById('themeBtn').onclick = cycleTheme;
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(getTheme()));

  // ---------- Hilfsfunktionen ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const stat = (id) => state.stats[id] || { right: 0, wrong: 0, box: 0 };
  const mastered = (id) => stat(id).box >= 2;
  const isWrong = (id) => { const s = state.stats[id]; return s && s.wrong > 0 && s.box === 0; };

  function record(id, ok) {
    const s = Object.assign({ right: 0, wrong: 0, box: 0 }, state.stats[id]);
    if (ok) { s.right++; s.box = Math.min(s.box + 1, 5); } else { s.wrong++; s.box = 0; }
    s.last = Date.now();
    state.stats[id] = s;
    save();
  }

  // Fehlerpunkte einer Frage: jede falsch beurteilte Antwort = 1 Fehlerpunkt (max. 3)
  function errorsFor(q, selected) {
    let e = 0;
    for (let i = 0; i < q.a.length; i++) if (q.c.includes(i) !== selected.includes(i)) e++;
    return e;
  }

  function catProgress(catId) {
    const list = QS.filter(q => q.cat === catId);
    const m = list.filter(q => mastered(q.id)).length;
    return { total: list.length, mastered: m, pct: list.length ? Math.round(m / list.length * 100) : 0 };
  }

  function ring(pct, label) {
    const r = 42, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return `<svg class="ring" viewBox="0 0 100 100" role="img" aria-label="${pct}%">
      <circle cx="50" cy="50" r="${r}" class="ring-bg"/>
      <circle cx="50" cy="50" r="${r}" class="ring-fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 50 50)"/>
      <text x="50" y="50" class="ring-num">${pct}%</text><text x="50" y="66" class="ring-lbl">${label}</text></svg>`;
  }

  function setNav(route) {
    const alias = { '/signalquiz': '/signale', '/rechner': '/mehr', '/faelle': '/ueben' };
    const r = alias[route] || route;
    document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.r === '/' ? r === '/' : r.startsWith(a.dataset.r)));
  }

  // ---------- Views ----------
  function viewHome() {
    const total = QS.length;
    const m = QS.filter(q => mastered(q.id)).length;
    const seen = QS.filter(q => state.stats[q.id]).length;
    const wrong = QS.filter(q => isWrong(q.id)).length;
    const pct = Math.round(m / total * 100);
    const lastExam = state.exams[state.exams.length - 1];
    const nextCat = CATS.find(c => !state.read[c.id]);
    const passed = state.exams.filter(e => e.passed).length;

    app.innerHTML = `
      <section class="hero card">
        ${ring(pct, 'gemeistert')}
        <div>
          <span class="eyebrow" style="color:rgba(255,255,255,.65)">Basistheorie Kat. B</span>
          <h2>Grüezi!</h2>
          <p class="muted">Lerne Schritt für Schritt für deine Theorieprüfung.</p>
          <div class="stats"><span class="stat-pill"><b>${seen}</b>/${total} beantwortet</span><span class="stat-pill"><b>${m}</b> gemeistert</span></div>
        </div>
      </section>
      <div class="grid2">
        <a class="tile primary" href="#/pruefung">${chip('file-check', 'red')}<b>Prüfung simulieren</b><small>50 Fragen · 45 Min.</small></a>
        <a class="tile" href="#/ueben/mix">${chip('target', 'blue')}<b>Schnell üben</b><small>15 gemischte Fragen</small></a>
        <a class="tile ${wrong ? 'warn' : ''}" href="#/ueben/fehler">${chip('rotate-ccw', 'amber')}<b>Fehler wiederholen</b><small>${wrong} offene Fehler</small></a>
        <a class="tile" href="#/signale">${chip('signpost', 'green')}<b>Alle Signale</b><small>${Signs.list.length} offizielle Signale</small></a>
      </div>
      <a class="card next" href="#/faelle">${chip('split', 'violet')}<div><span class="eyebrow">Neu · Fallbeispiele</span><b>Verkehrssituationen lösen</b><small class="muted">${caseDone()} von ${Cases.list.length} gelöst</small></div>${CHEV}</a>
      ${nextCat ? `<a class="card next" href="#/lernen/${nextCat.id}">${catChip(nextCat.id)}<div><span class="eyebrow">Weiterlernen</span><b>${nextCat.title}</b></div>${CHEV}</a>` : `<div class="card next">${chip('graduation-cap', 'green')}<div><b>Alle Kapitel gelesen!</b><small class="muted">Jetzt fleissig Prüfungen simulieren.</small></div></div>`}
      <section class="card">
        <h3>Prüfungssimulationen</h3>
        ${lastExam ? `<p>Letzte Simulation: <b class="${lastExam.passed ? 'ok' : 'bad'}">${lastExam.points}/${EXAM.maxPoints} Punkte, ${lastExam.passed ? 'bestanden' : 'nicht bestanden'}</b></p>
        <p class="muted">${state.exams.length} Simulation(en), davon ${passed} bestanden.</p>
        ${examChart()}` : '<p class="muted">Noch keine Prüfung simuliert. Bestanden ist ab 135 von 150 Punkten.</p>'}
      </section>
      <section class="card">
        <h3>Fortschritt nach Kapitel</h3>
        ${CATS.map(c => { const p = catProgress(c.id); return `<a class="bar-row" href="#/lernen/${c.id}">${catChip(c.id, 'sm')}<span>${c.title}</span><span class="bar"><i style="width:${p.pct}%"></i></span><span class="muted small">${p.mastered}/${p.total}</span></a>`; }).join('')}
      </section>`;
  }

  function examChart() {
    const ex = state.exams.slice(-10);
    if (!ex.length) return '';
    const w = 300, h = 90, pad = 4, bw = (w - pad * 2) / 10;
    const y = (p) => h - (p / EXAM.maxPoints) * (h - 10);
    const bars = ex.map((e, i) => `<rect x="${pad + i * bw + 3}" y="${y(e.points)}" width="${bw - 6}" height="${h - y(e.points)}" rx="3" class="${e.passed ? 'b-ok' : 'b-bad'}"><title>${e.points} Punkte</title></rect>`).join('');
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Punkte der letzten Simulationen">
      ${bars}<line x1="0" x2="${w}" y1="${y(EXAM.passPoints)}" y2="${y(EXAM.passPoints)}" class="pass-line"/>
      <text x="${w - 2}" y="${y(EXAM.passPoints) - 3}" text-anchor="end" class="pass-lbl">135</text></svg>`;
  }

  function viewLearn() {
    app.innerHTML = `<h2 class="page-title">Lernen</h2>
      <p class="muted">Lies die Kapitel und übe danach die passenden Fragen. Tippe auf ein Signal in einer Lektion, um seine Erklärung zu sehen.</p>
      <a class="card next" href="#/signale">${chip('signpost', 'green')}<div><span class="eyebrow">Nachschlagen</span><b>Alle ${Signs.list.length} Signale & Markierungen</b></div>${CHEV}</a>
      <div class="list">${CATS.map(c => {
        const p = catProgress(c.id);
        return `<a class="list-item" href="#/lernen/${c.id}">${catChip(c.id)}
          <span class="li-body"><b>${c.title}</b><small class="muted">${p.total} Fragen · ${p.pct}% gemeistert</small></span>
          ${state.read[c.id] ? `<span class="badge ok">${icon('check')} gelesen</span>` : CHEV}</a>`;
      }).join('')}</div>`;
  }

  function viewLesson(id) {
    const c = CATMAP[id];
    if (!c) return go('#/lernen');
    const idx = CATS.indexOf(c);
    const next = CATS[idx + 1];
    const prev = CATS[idx - 1];
    app.innerHTML = `<a class="back" href="#/lernen">${icon('chevron-left')} Alle Kapitel</a>
      <article class="card lesson"><div class="lesson-head">${catChip(id, 'lg')}<div><span class="eyebrow">Kapitel ${idx + 1} von ${CATS.length}</span><h2>${c.title}</h2></div></div>${window.LESSONS[id]}</article>
      <div class="actions">
        <button class="btn ${state.read[id] ? 'ghost' : ''}" id="markRead">${state.read[id] ? icon('check') + ' Gelesen' : 'Als gelesen markieren'}</button>
        <a class="btn primary" href="#/ueben/${id}">Fragen üben (${catProgress(id).total})</a>
      </div>
      <div class="pager">${prev ? `<a href="#/lernen/${prev.id}">‹ ${prev.title}</a>` : '<span></span>'}${next ? `<a href="#/lernen/${next.id}" style="text-align:right">${next.title} ›</a>` : ''}</div>`;
    bindSignFigures(app);
    $('#markRead').onclick = () => { state.read[id] = !state.read[id]; save(); viewLesson(id); };
    window.scrollTo(0, 0);
  }

  // ---------- Signal-Übersicht (alle offiziellen Signale der SSV) ----------
  let signFilter = { g: 'alle', q: '' };
  const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  function viewSigns(group) {
    if (group) signFilter.g = group;
    const G = Signs.GROUPS;
    const known = Signs.quizzable().filter(s => (state.signs[s.n] || 0) > 0).length;
    app.innerHTML = `<h2 class="page-title">Signale & Markierungen</h2>
      <p class="muted">Alle <b>${Signs.list.length}</b> offiziellen Signale, Zusatztafeln, Markierungen und Leiteinrichtungen der Schweiz (Signalisationsverordnung SSV). Tippe ein Signal an für die Erklärung.</p>
      <div class="actions"><a class="btn primary" style="flex:none" href="#/signalquiz/${signFilter.g}">${icon('sparkles')} Signal-Quiz${signFilter.g !== 'alle' ? ' (diese Gruppe)' : ''}</a><span class="muted small">${known} von ${Signs.quizzable().length} schon richtig erkannt</span></div>
      <div class="search-wrap">${icon('search')}<input type="search" id="signSearch" class="search" placeholder="Suchen, z. B. «Parkieren» oder «2.49»" value="${esc(signFilter.q)}" aria-label="Signale durchsuchen"></div>
      <div class="chips" role="tablist">${[{ id: 'alle', title: 'Alle' }].concat(G).map(g =>
        `<button class="chip ${signFilter.g === g.id ? 'active' : ''}" data-g="${g.id}">${g.id === 'alle' ? icon('layers') : grpIc(g.id)} ${g.title}</button>`).join('')}</div>
      <div id="signList"></div>
      <p class="small muted">Quelle: Signalisationsverordnung (SSV, SR 741.21), Anhang 2. «Beispiel» bedeutet: Die Abbildung zeigt eine mögliche Ausführung.</p>`;
    const list = $('#signList');
    const draw = () => {
      const q = norm(signFilter.q.trim());
      const groups = G.filter(g => signFilter.g === 'alle' || g.id === signFilter.g);
      let html = '', count = 0;
      groups.forEach(g => {
        const items = Signs.list.filter(s => s.g === g.id && (!q || norm(s.name + ' ' + s.n + ' ' + (s.d || '')).includes(q)));
        if (!items.length) return;
        count += items.length;
        html += `<div class="grp-head">${grpChip(g.id, 'sm')}<h3>${g.title} <span class="muted small">(${items.length})</span></h3></div>
          ${q ? '' : `<p class="small muted">${g.info}</p>`}
          <div class="sign-grid">${items.map(s => `<button class="sign-card ${(state.signs[s.n] || 0) > 0 ? 'learned' : ''}" data-n="${s.n}">
            <span class="sign">${Signs.img(s.n)}</span><span class="sign-no">${s.n}</span><span class="sign-name">${esc(s.name)}</span></button>`).join('')}</div>`;
      });
      list.innerHTML = html || '<p class="muted">Kein Signal gefunden.</p>';
      list.querySelectorAll('.sign-card').forEach(b => b.onclick = () => showSign(b.dataset.n));
    };
    draw();
    $('#signSearch').oninput = (e) => { signFilter.q = e.target.value; draw(); };
    app.querySelectorAll('.chip').forEach(c => c.onclick = () => { signFilter.g = c.dataset.g; viewSigns(); });
  }

  function showSign(n) {
    const s = Signs.get(n);
    if (!s) return;
    const g = Signs.GROUPS.find(x => x.id === s.g);
    const shared = Signs.imgCount[s.img] > 1;
    modal(`<div class="sign big">${Signs.img(n)}</div>
      <p class="muted small">${g ? g.title : ''} · Nr. ${s.n}${s.ex ? ' · Beispiel' : ''}</p>
      <h3>${esc(s.name)}</h3>
      ${s.d ? `<p>${esc(s.d)}</p>` : '<p class="muted">Der Name erklärt die Bedeutung. Dieses Signal ist für die Basistheorie weniger wichtig.</p>'}
      ${shared ? `<p class="small muted">Die Abbildung zeigt mehrere Markierungen; die Nummern stehen im Bild.</p>` : ''}`);
  }

  // Signale in Lektionen antippbar machen
  function bindSignFigures(root) {
    root.querySelectorAll('[data-sign]').forEach(f => { f.tabIndex = 0; f.setAttribute('role', 'button'); f.onclick = () => showSign(f.dataset.sign); f.onkeydown = (e) => { if (e.key === 'Enter') showSign(f.dataset.sign); }; });
    root.querySelectorAll('img.ssv.inline').forEach(im => { const m = /\(([\d.]+)\)$/.exec(im.alt); if (m) { im.style.cursor = 'pointer'; im.onclick = () => showSign(m[1]); } });
  }

  function modal(html) {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true">${html}<button class="btn primary close">Schliessen</button></div>`;
    document.body.appendChild(m);
    const close = () => m.remove();
    m.onclick = (e) => { if (e.target === m || e.target.classList.contains('close')) close(); };
    $('.close', m).focus();
  }

  function viewSignQuiz(group) {
    const g = Signs.GROUPS.find(x => x.id === group);
    const pool = Signs.quizzable().filter(s => !g || s.g === g.id);
    // Unbekannte und zuletzt falsche Signale zuerst
    const ids = shuffle(pool).sort((a, b) => (state.signs[a.n] || 0) - (state.signs[b.n] || 0)).map(s => s.n);
    let i = 0, score = 0;
    const total = Math.min(15, ids.length);
    const back = `#/signale${g ? '/' + g.id : ''}`;
    const render = () => {
      if (i >= total) {
        app.innerHTML = `<div class="card center">${chip('trophy', 'amber', 'lg')}<h2>Signal-Quiz beendet</h2><p class="big-score">${score} / ${total}</p>
          <div class="actions"><a class="btn" href="${back}">Zur Übersicht</a><button class="btn primary" id="again">Nochmals</button></div></div>`;
        $('#again').onclick = () => viewSignQuiz(group);
        return;
      }
      const s = Signs.get(ids[i]);
      // Antwortmöglichkeiten aus derselben Gruppe mit anderem Namen
      const others = shuffle(Signs.quizzable().filter(x => x.g === s.g && x.n !== s.n && x.name !== s.name));
      const picked = [];
      for (const o of others) { if (!picked.some(p => p.name === o.name)) picked.push(o); if (picked.length === 2) break; }
      const opts = shuffle([s, ...picked]);
      app.innerHTML = `<div class="quiz-top"><a class="back" href="${back}">${icon('x')} Abbrechen</a><span class="muted">${i + 1} / ${total}${g ? ' · ' + g.title : ''}</span></div>
        <div class="card"><div class="sign big">${Signs.img(s.n)}</div><p class="q-text center">Wie heisst ${s.g === '6' ? 'diese Markierung' : 'dieses Signal'}?</p>
        <div class="opts">${opts.map(o => `<button class="opt" data-n="${o.n}"><span class="opt-txt">${esc(o.name)}</span></button>`).join('')}</div>
        <div id="fb"></div></div>`;
      app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const ok = b.dataset.n === s.n;
        if (ok) score++;
        state.signs[s.n] = ok ? (state.signs[s.n] || 0) + 1 : 0; save();
        app.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.n === s.n) x.classList.add('correct'); else if (x === b) x.classList.add('wrong'); });
        $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Richtig!' : 'Falsch.'}</b> <b>${esc(s.name)}</b> (${s.n}): ${esc(s.d)}</div>
          <button class="btn primary full" id="nx">Weiter</button>`;
        $('#nx').onclick = () => { i++; render(); window.scrollTo(0, 0); };
      });
    };
    render();
  }

  function viewPracticeMenu() {
    const wrong = QS.filter(q => isWrong(q.id)).length;
    const unseen = QS.filter(q => !state.stats[q.id]).length;
    app.innerHTML = `<h2 class="page-title">Üben</h2>
      <p class="muted">Im Übungsmodus siehst du nach jeder Frage sofort die Lösung mit Erklärung.</p>
      <div class="grid2">
        <a class="tile primary" href="#/ueben/mix">${chip('target', 'red')}<b>Gemischt</b><small>15 Fragen, Schwächen zuerst</small></a>
        <a class="tile ${wrong ? 'warn' : ''}" href="#/ueben/fehler">${chip('rotate-ccw', 'amber')}<b>Fehlerfragen</b><small>${wrong} offen</small></a>
        <a class="tile" href="#/ueben/neu">${chip('sparkles', 'violet')}<b>Neue Fragen</b><small>${unseen} noch nie beantwortet</small></a>
        <a class="tile" href="#/ueben/alle">${chip('library', 'blue')}<b>Alle Fragen</b><small>${QS.length} Fragen, zufällig</small></a>
      </div>
      <a class="card next" href="#/faelle">${chip('split', 'violet')}<div><span class="eyebrow">Fallbeispiele</span><b>Verkehrssituationen lösen</b><small class="muted">Wer fährt zuerst? Was tust du? · ${caseDone()}/${Cases.list.length} gelöst</small></div>${CHEV}</a>
      <h3>Nach Kapitel</h3>
      <div class="list">${CATS.map(c => { const p = catProgress(c.id); return `<a class="list-item" href="#/ueben/${c.id}">${catChip(c.id)}<span class="li-body"><b>${c.title}</b><span class="bar"><i style="width:${p.pct}%"></i></span></span><span class="muted small">${p.mastered}/${p.total}</span></a>`; }).join('')}</div>`;
  }

  function pickPractice(mode) {
    let pool;
    if (mode === 'fehler') pool = QS.filter(q => isWrong(q.id));
    else if (mode === 'neu') pool = QS.filter(q => !state.stats[q.id]);
    else if (mode === 'alle') return shuffle(QS);
    else if (CATMAP[mode]) return shuffle(QS.filter(q => q.cat === mode)).sort((a, b) => stat(a.id).box - stat(b.id).box);
    else pool = QS;
    // Schwächen zuerst: tiefe Box, dann zufällig
    const sorted = shuffle(pool).sort((a, b) => stat(a.id).box - stat(b.id).box);
    return mode === 'mix' ? sorted.slice(0, 15) : sorted;
  }

  // ---------- Quiz-Engine ----------
  function prepare(q) { return { q, order: shuffle([0, 1, 2].slice(0, q.a.length)), selected: [] }; }

  function questionHTML(item, idx, total, showSolution) {
    const { q, order, selected } = item;
    return `${q.sign ? `<div class="sign q-sign">${Signs.render(q.sign)}</div>` : ''}
      <p class="q-meta muted small">${catIc(q.cat)} ${CATMAP[q.cat].title} · Frage ${idx + 1}/${total}</p>
      <p class="q-text">${esc(q.text)}</p>
      <p class="hint small muted">Eine oder zwei Antworten sind richtig.</p>
      <div class="opts">${order.map((oi, k) => {
        const sel = selected.includes(oi);
        let cls = sel ? 'selected' : '';
        if (showSolution) {
          const corr = q.c.includes(oi);
          cls += corr ? ' correct' : (sel ? ' wrong' : '');
        }
        return `<button class="opt ${cls}" data-oi="${oi}" aria-pressed="${sel}" ${showSolution ? 'disabled' : ''}>
          <span class="box">${sel ? '✓' : ''}</span><span class="opt-letter">${'ABC'[k]}</span><span class="opt-txt">${esc(q.a[oi])}</span></button>`;
      }).join('')}</div>`;
  }

  function bindOptions(item, rerender) {
    app.querySelectorAll('.opt[data-oi]').forEach(b => b.onclick = () => {
      const oi = +b.dataset.oi;
      const s = item.selected;
      const at = s.indexOf(oi);
      if (at >= 0) s.splice(at, 1); else s.push(oi);
      rerender();
    });
  }

  function viewPractice(mode) {
    const list = pickPractice(mode).map(prepare);
    const title = mode === 'fehler' ? 'Fehlerfragen' : mode === 'neu' ? 'Neue Fragen' : mode === 'alle' ? 'Alle Fragen' : CATMAP[mode] ? CATMAP[mode].title : 'Gemischt';
    if (!list.length) {
      app.innerHTML = `<a class="back" href="#/ueben">${icon('chevron-left')} Üben</a><div class="card center">${chip('circle-check', 'green', 'lg')}<h2>Nichts offen</h2>
        <p>${mode === 'fehler' ? 'Du hast keine offenen Fehlerfragen.' : 'Keine Fragen in dieser Auswahl.'}</p>
        <a class="btn primary" href="#/ueben/mix">Gemischt üben</a></div>`;
      return;
    }
    let i = 0, right = 0, checked = false;
    const render = () => {
      if (i >= list.length) return finish();
      const item = list[i];
      app.innerHTML = `<div class="quiz-top"><a class="back" href="#/ueben">${icon('chevron-left')} ${esc(title)}</a><span class="muted">${icon('check')} ${right} richtig</span></div>
        <div class="progress"><i style="width:${(i / list.length) * 100}%"></i></div>
        <div class="card">${questionHTML(item, i, list.length, checked)}<div id="fb"></div></div>
        <div class="actions sticky">${checked ? `<button class="btn primary full" id="next">${i + 1 < list.length ? 'Weiter' : 'Auswertung'}</button>`
          : `<button class="btn primary full" id="check" ${item.selected.length ? '' : 'disabled'}>Prüfen</button>`}</div>`;
      if (checked) {
        const err = errorsFor(item.q, item.selected);
        $('#fb').innerHTML = `<div class="feedback ${err ? 'bad' : 'ok'}"><b>${err ? `Leider falsch (${err} Fehlerpunkt${err > 1 ? 'e' : ''})` : 'Richtig!'}</b><p>${esc(item.q.exp)}</p></div>`;
        $('#next').onclick = () => { i++; checked = false; render(); window.scrollTo(0, 0); };
      } else {
        bindOptions(item, render);
        $('#check').onclick = () => {
          const ok = errorsFor(item.q, item.selected) === 0;
          if (ok) right++;
          record(item.q.id, ok);
          checked = true; render();
        };
      }
    };
    const finish = () => {
      const pct = Math.round(right / list.length * 100);
      app.innerHTML = `<div class="card center">${ring(pct, 'richtig')}<h2>${right} von ${list.length} richtig</h2>
        <p class="muted">${pct >= 90 ? 'Prüfungsniveau erreicht!' : 'Weiter so. Falsche Fragen landen bei den Fehlerfragen.'}</p>
        <div class="actions"><a class="btn" href="#/ueben">Übersicht</a><button class="btn primary" id="again">Nochmals</button></div></div>`;
      $('#again').onclick = () => viewPractice(mode);
    };
    render();
  }

  // ---------- Prüfungssimulation ----------
  let exam = null;

  function viewExamIntro() {
    if (exam && !exam.done) return viewExam();
    app.innerHTML = `<h2 class="page-title">Prüfungssimulation</h2>
      <div class="card">
        <ul class="facts">
          <li>${chip('library', 'blue', 'sm')}<span><b>${EXAM.count} Fragen</b> aus allen Kapiteln</span></li>
          <li>${chip('timer', 'amber', 'sm')}<span><b>${EXAM.minutes} Minuten</b> Zeit</span></li>
          <li>${chip('target', 'violet', 'sm')}<span>Pro Frage <b>3 Punkte</b>, max. <b>${EXAM.maxPoints}</b></span></li>
          <li>${chip('circle-check', 'green', 'sm')}<span>Bestanden ab <b>${EXAM.passPoints} Punkten</b> (höchstens 15 Fehlerpunkte)</span></li>
          <li>${chip('check', 'red', 'sm')}<span>Pro Frage sind <b>eine oder zwei</b> Antworten richtig</span></li>
        </ul>
        <p class="small muted">Bewertung in dieser App: Jede falsch angekreuzte oder fehlende richtige Antwort gibt 1 Fehlerpunkt (max. 3 pro Frage). Unbeantwortete Fragen zählen 3 Fehlerpunkte. Die Lösungen siehst du erst am Schluss.</p>
        <button class="btn primary full" id="start">Prüfung starten</button>
      </div>`;
    $('#start').onclick = startExam;
  }

  function startExam() {
    // Fragen proportional auf die Kapitel verteilen
    const byCat = {};
    QS.forEach(q => (byCat[q.cat] = byCat[q.cat] || []).push(q));
    let picked = [];
    const shares = CATS.map(c => ({ c: c.id, exact: (byCat[c.id] || []).length / QS.length * EXAM.count }));
    shares.forEach(s => { s.n = Math.floor(s.exact); });
    let rest = EXAM.count - shares.reduce((a, s) => a + s.n, 0);
    shuffle(shares).sort((a, b) => (b.exact - b.n) - (a.exact - a.n)).forEach(s => { if (rest > 0) { s.n++; rest--; } });
    shares.forEach(s => { picked = picked.concat(shuffle(byCat[s.c]).slice(0, s.n)); });
    exam = { items: shuffle(picked).map(prepare), i: 0, start: Date.now(), done: false };
    clearInterval(viewExam.timer);
    viewExam();
  }

  function timeLeft() { return Math.max(0, EXAM.minutes * 60 - Math.floor((Date.now() - exam.start) / 1000)); }
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  function viewExam() {
    if (!exam) return viewExamIntro();
    if (exam.done) return viewExamResult();
    const item = exam.items[exam.i];
    const answered = exam.items.filter(x => x.selected.length).length;
    app.innerHTML = `<div class="quiz-top"><span class="timer" id="timer">${icon('timer')}<span>${fmt(timeLeft())}</span></span><span class="muted">${answered}/${EXAM.count} beantwortet</span></div>
      <div class="card">${questionHTML(item, exam.i, EXAM.count, false)}</div>
      <div class="actions sticky">
        <button class="btn" id="prev" ${exam.i === 0 ? 'disabled' : ''}>‹ Zurück</button>
        ${exam.i < EXAM.count - 1 ? '<button class="btn primary" id="nextq">Weiter ›</button>' : '<button class="btn primary" id="submit">Abgeben</button>'}
      </div>
      <details class="card navgrid"><summary>Fragenübersicht</summary><div class="qgrid">${exam.items.map((x, k) =>
        `<button class="qn ${x.selected.length ? 'done' : ''} ${k === exam.i ? 'cur' : ''}" data-k="${k}">${k + 1}</button>`).join('')}</div>
        <button class="btn full" id="submit2">Prüfung abgeben</button></details>`;
    bindOptions(item, viewExam);
    $('#prev').onclick = () => { exam.i--; viewExam(); };
    const nx = $('#nextq'); if (nx) nx.onclick = () => { exam.i++; viewExam(); window.scrollTo(0, 0); };
    const sb = $('#submit'); if (sb) sb.onclick = submitExam;
    $('#submit2').onclick = submitExam;
    app.querySelectorAll('.qn').forEach(b => b.onclick = () => { exam.i = +b.dataset.k; viewExam(); });
    clearInterval(viewExam.timer);
    viewExam.timer = setInterval(() => {
      const el = $('#timer');
      if (!exam || exam.done || !el) return clearInterval(viewExam.timer);
      const t = timeLeft();
      el.lastChild.textContent = fmt(t);
      el.classList.toggle('low', t < 300);
      if (t <= 0) { clearInterval(viewExam.timer); finishExam(true); }
    }, 1000);
  }

  function submitExam() {
    const open = exam.items.filter(x => !x.selected.length).length;
    if (open && !confirm(`${open} Frage(n) sind noch unbeantwortet und zählen je 3 Fehlerpunkte. Trotzdem abgeben?`)) return;
    finishExam(false);
  }

  function finishExam(timeout) {
    clearInterval(viewExam.timer);
    let errors = 0;
    exam.items.forEach(x => {
      x.err = x.selected.length ? errorsFor(x.q, x.selected) : 3;
      errors += x.err;
      record(x.q.id, x.err === 0);
    });
    const points = Math.max(0, EXAM.maxPoints - errors);
    exam.done = true;
    exam.result = { points, errors, passed: points >= EXAM.passPoints, timeout, seconds: Math.min(EXAM.minutes * 60, Math.round((Date.now() - exam.start) / 1000)) };
    state.exams.push({ date: Date.now(), points, errors, passed: exam.result.passed });
    save();
    viewExamResult();
  }

  function viewExamResult() {
    const r = exam.result;
    const wrongItems = exam.items.filter(x => x.err > 0);
    const perCat = {};
    exam.items.forEach(x => { const p = perCat[x.q.cat] = perCat[x.q.cat] || { n: 0, err: 0 }; p.n++; p.err += x.err; });
    app.innerHTML = `<div class="card center result ${r.passed ? 'pass' : 'fail'}">
        ${chip(r.passed ? 'trophy' : 'book-open', r.passed ? 'green' : 'red', 'lg')}
        <h2>${r.passed ? 'Bestanden!' : 'Nicht bestanden'}</h2>
        <p class="big-score">${r.points} / ${EXAM.maxPoints}</p>
        <p class="muted">${r.errors} Fehlerpunkte (erlaubt: 15) · Zeit ${fmt(r.seconds)}${r.timeout ? ' · Zeit abgelaufen' : ''}</p>
        <div class="actions"><a class="btn" href="#/">Start</a><button class="btn primary" id="newExam">Neue Prüfung</button></div>
      </div>
      <section class="card"><h3>Fehlerpunkte nach Kapitel</h3>${Object.entries(perCat).sort((a, b) => b[1].err - a[1].err).map(([c, p]) =>
        `<a class="bar-row" href="#/lernen/${c}" style="grid-template-columns:auto 1fr auto">${catChip(c, 'sm')}<span>${CATMAP[c].title}</span><span class="muted small">${p.err} FP / ${p.n} Fragen</span></a>`).join('')}</section>
      <h3>${wrongItems.length ? `Deine Fehler (${wrongItems.length})` : 'Keine Fehler, perfekt!'}</h3>
      ${wrongItems.map((x) => `<div class="card review">${questionHTML(x, exam.items.indexOf(x), EXAM.count, true)}
        <div class="feedback bad"><b>${x.selected.length ? `${x.err} Fehlerpunkt${x.err > 1 ? 'e' : ''}` : 'Nicht beantwortet (3 Fehlerpunkte)'}</b><p>${esc(x.q.exp)}</p></div></div>`).join('')}`;
    $('#newExam').onclick = () => { exam = null; viewExamIntro(); };
    window.scrollTo(0, 0);
  }

  // ---------- Fallbeispiele ----------
  const caseDone = () => Cases.list.filter(c => (state.cases[c.id] || 0) > 0).length;
  let caseRun = null; // { ids, i, right }

  function viewCasesMenu() {
    const order = Cases.list.filter(c => c.type === 'order'), choice = Cases.list.filter(c => c.type === 'choice');
    const item = (c) => `<a class="list-item" href="#/faelle/${c.id}">${chip(c.type === 'order' ? 'split' : 'target', c.type === 'order' ? 'violet' : 'blue', 'sm')}
      <span class="li-body"><b>${esc(c.title)}</b></span>${(state.cases[c.id] || 0) > 0 ? `<span class="badge ok">${icon('check')} gelöst</span>` : CHEV}</a>`;
    app.innerHTML = `<h2 class="page-title">Fallbeispiele</h2>
      <p class="muted">Verkehrssituationen von oben. Bei «Wer fährt zuerst?» tippst du die Fahrzeuge in der richtigen Reihenfolge an. Die Pfeile zeigen, wohin jedes Fahrzeug fährt, die orangen Punkte sind Blinker.</p>
      <div class="actions"><button class="btn primary" id="runAll">${icon('sparkles')} Alle durchspielen</button></div>
      <p class="small muted">${caseDone()} von ${Cases.list.length} gelöst. Ungelöste kommen zuerst.</p>
      <h3>Wer fährt zuerst? (${order.length})</h3><div class="list">${order.map(item).join('')}</div>
      <h3>Was tust du? (${choice.length})</h3><div class="list">${choice.map(item).join('')}</div>`;
    $('#runAll').onclick = () => {
      const ids = shuffle(Cases.list).sort((a, b) => (state.cases[a.id] || 0) - (state.cases[b.id] || 0)).map(c => c.id);
      caseRun = { ids, i: 0, right: 0 };
      go('#/faelle/' + ids[0]);
    };
  }

  function viewCase(id) {
    const cs = Cases.list.find(c => c.id === id);
    if (!cs) return go('#/faelle');
    if (caseRun && caseRun.ids[caseRun.i] !== id) caseRun = null;
    const pos = caseRun ? `${caseRun.i + 1} / ${caseRun.ids.length}` : '';
    let order = [], sel = -1, done = false;
    const nextHref = () => {
      if (caseRun) return caseRun.i + 1 < caseRun.ids.length ? '#/faelle/' + caseRun.ids[caseRun.i + 1] : '#/faelle';
      const k = Cases.list.indexOf(cs);
      return Cases.list[k + 1] ? '#/faelle/' + Cases.list[k + 1].id : '#/faelle';
    };
    const render = () => {
      const isOrder = cs.type === 'order';
      const ok = done && (isOrder ? order.join() === cs.answer.join() : cs.c.includes(sel));
      const shown = done && isOrder ? cs.answer : order;
      app.innerHTML = `<div class="quiz-top"><a class="back" href="#/faelle">${icon('chevron-left')} Fallbeispiele</a><span class="muted">${pos}</span></div>
        <div class="card case">
          <p class="q-meta muted small">${icon(isOrder ? 'split' : 'target')} ${esc(cs.title)}</p>
          <p class="q-text">${isOrder ? 'In welcher Reihenfolge fahren die Fahrzeuge?' : esc(cs.q)}</p>
          ${isOrder ? `<p class="hint small muted">${done ? 'Richtige Reihenfolge:' : 'Tippe die Fahrzeuge der Reihe nach an. Nochmals tippen entfernt.'}</p>` : ''}
          <div class="case-scene">${Cases.render(cs, { order: shown, interactive: isOrder && !done })}</div>
          ${isOrder ? `<div class="order-line">${cs.scene.v.map((_, k) => { const v = shown[k]; return `<span class="slot ${v ? 'on' : ''}">${v ? esc(v) : k + 1}</span>`; }).join('<span class="muted">›</span>')}</div>`
            : `<div class="opts">${cs.opts.map((o, k) => {
              let cls = sel === k ? 'selected' : '';
              if (done) cls = cs.c.includes(k) ? 'correct' : (sel === k ? 'wrong' : '');
              return `<button class="opt ${cls}" data-k="${k}" ${done ? 'disabled' : ''}><span class="opt-letter">${'ABCD'[k]}</span><span class="opt-txt">${esc(o)}</span></button>`;
            }).join('')}</div>`}
          ${done ? `<div class="feedback ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Richtig!' : isOrder ? `Leider falsch. Deine Reihenfolge: ${order.join(', ')}` : 'Leider falsch.'}</b><p>${esc(cs.exp)}</p></div>` : ''}
        </div>
        <div class="actions sticky">${done ? `<a class="btn primary full" href="${nextHref()}">${caseRun && caseRun.i + 1 >= caseRun.ids.length ? 'Fertig' : 'Nächster Fall'}</a>`
          : `${isOrder ? '<button class="btn" id="reset">Zurücksetzen</button>' : ''}<button class="btn primary" id="check" ${(isOrder ? order.length === cs.scene.v.length : sel >= 0) ? '' : 'disabled'}>Prüfen</button>`}</div>`;
      if (done) {
        const a = $('.actions.sticky a');
        a.onclick = () => { if (caseRun) { caseRun.i++; if (caseRun.i >= caseRun.ids.length) caseRun = null; } };
        return;
      }
      if (isOrder) {
        app.querySelectorAll('.cv').forEach(g => g.onclick = () => {
          const v = g.dataset.v, at = order.indexOf(v);
          if (at >= 0) order.splice(at, 1); else order.push(v);
          render();
        });
        $('#reset').onclick = () => { order = []; render(); };
      } else {
        app.querySelectorAll('.opt').forEach(b => b.onclick = () => { sel = +b.dataset.k; render(); });
      }
      $('#check').onclick = () => {
        done = true;
        const right = isOrder ? order.join() === cs.answer.join() : cs.c.includes(sel);
        state.cases[cs.id] = right ? (state.cases[cs.id] || 0) + 1 : 0; save();
        if (caseRun && right) caseRun.right++;
        render();
      };
    };
    render();
  }

  // ---------- Anhalteweg-Rechner ----------
  function viewCalc() {
    app.innerHTML = `<h2 class="page-title">Anhalteweg-Rechner</h2>
      <div class="card">
        <label class="lbl">Geschwindigkeit: <b id="vOut">50</b> km/h</label>
        <input type="range" id="v" min="10" max="140" step="10" value="50">
        <label class="lbl">Reaktionszeit: <b id="tOut">1.0</b> s <span class="muted small">(Faustregel: 1 s; müde/abgelenkt: deutlich mehr)</span></label>
        <input type="range" id="t" min="0.5" max="3" step="0.5" value="1">
        <label class="chk"><input type="checkbox" id="g"> Gefahrenbremsung (Bremsweg halbiert)</label>
        <div id="calcOut"></div>
      </div>
      <div class="card small"><b>Formeln (Faustregeln):</b><br>Reaktionsweg = (v ÷ 10) × 3 × Reaktionszeit<br>Bremsweg = (v ÷ 10)², Gefahrenbremsung ÷ 2<br>Anhalteweg = Reaktionsweg + Bremsweg<br><span class="muted">Die Faustregeln gelten für trockene Fahrbahn. Bei Nässe, Schnee oder Eis wird der Bremsweg viel länger.</span></div>`;
    const upd = () => {
      const v = +$('#v').value, t = +$('#t').value, g = $('#g').checked;
      const rw = v / 10 * 3 * t, bw = (v / 10) ** 2 / (g ? 2 : 1), aw = rw + bw;
      $('#vOut').textContent = v; $('#tOut').textContent = t.toFixed(1);
      const max = 14 * 3 * 3 + 196;
      const f = (x) => (Math.round(x * 10) / 10).toLocaleString('de-CH');
      $('#calcOut').innerHTML = `<div class="stopbar"><i class="rw" style="width:${rw / max * 100}%"></i><i class="bw" style="width:${bw / max * 100}%"></i></div>
        <div class="legend"><span><i class="rw"></i>Reaktionsweg <b>${f(rw)} m</b></span><span><i class="bw"></i>Bremsweg <b>${f(bw)} m</b></span></div>
        <p class="big-score">${f(aw)} m</p><p class="center muted">Anhalteweg</p>`;
    };
    ['v', 't', 'g'].forEach(id => $('#' + id).oninput = upd);
    upd();
  }

  // ---------- Mehr ----------
  function viewMore() {
    app.innerHTML = `<h2 class="page-title">Mehr</h2>
      <div class="list">
        <a class="list-item" href="#/signale">${chip('signpost', 'green')}<span class="li-body"><b>Alle Signale & Markierungen</b><small class="muted">${Signs.list.length} offizielle Signale mit Erklärung, Quiz</small></span>${CHEV}</a>
        <a class="list-item" href="#/faelle">${chip('split', 'violet')}<span class="li-body"><b>Fallbeispiele</b><small class="muted">${Cases.list.length} Verkehrssituationen zum Einordnen</small></span>${CHEV}</a>
        <a class="list-item" href="#/rechner">${chip('calculator', 'amber')}<span class="li-body"><b>Anhalteweg-Rechner</b><small class="muted">Reaktions- und Bremsweg berechnen</small></span>${CHEV}</a>
        <a class="list-item" href="#/lernen/ausweis">${chip('id-card', 'blue')}<span class="li-body"><b>Weg zum Führerausweis</b><small class="muted">Alle Schritte und Fristen</small></span>${CHEV}</a>
        <a class="list-item" href="#/lernen/unfall">${chip('phone', 'red')}<span class="li-body"><b>Notrufnummern</b><small class="muted">117 · 118 · 144 · 112 · 1414</small></span>${CHEV}</a>
      </div>
      <div class="card">
        <h3 style="margin-top:0">Darstellung</h3>
        <div class="seg" id="themeSeg">${Object.entries(THEMES).map(([k, v]) => `<button data-t="${k}" class="${getTheme() === k ? 'on' : ''}">${icon(THEME_IC[k])} ${v}</button>`).join('')}</div>
        <p class="small muted">«Auto» folgt der Einstellung deines Handys.</p>
      </div>
      <div class="card">
        <h3 style="margin-top:0">Statistik</h3>
        <p>${Object.keys(state.stats).length} von ${QS.length} Fragen beantwortet, ${QS.filter(q => mastered(q.id)).length} gemeistert (2× in Folge richtig).</p>
        <p>${state.exams.length} Prüfungssimulationen, ${state.exams.filter(e => e.passed).length} bestanden.</p>
        <button class="btn danger" id="reset">Fortschritt zurücksetzen</button>
      </div>
      <div class="card small muted">
        <p><b>Hinweis:</b> Diese App ist ein Lernhilfsmittel und nicht offiziell. Die Inhalte beruhen auf dem Schweizer Strassenverkehrsrecht (SVG, VRV, SSV, VZV) und wurden sorgfältig zusammengestellt. Verbindlich sind die aktuellen Gesetzestexte (fedlex.admin.ch) und die Angaben deines kantonalen Strassenverkehrsamts. Die offiziellen Prüfungsfragen sind nicht öffentlich.</p>
        <p>Dein Fortschritt wird nur lokal in diesem Browser gespeichert.</p>
      </div>`;
    app.querySelectorAll('#themeSeg button').forEach(b => b.onclick = () => { applyTheme(b.dataset.t); viewMore(); });
    $('#reset').onclick = () => {
      if (confirm('Wirklich den gesamten Lernfortschritt löschen?')) { state = blank(); save(); viewMore(); }
    };
  }

  // ---------- Router ----------
  function go(h) { location.hash = h; }
  function route() {
    const h = location.hash.replace(/^#/, '') || '/';
    const parts = h.split('/').filter(Boolean);
    if (parts[0] !== 'pruefung') clearInterval(viewExam.timer);
    setNav('/' + (parts[0] || ''));
    document.querySelectorAll('.modal').forEach(m => m.remove());
    switch (parts[0]) {
      case undefined: viewHome(); break;
      case 'lernen': parts[1] ? viewLesson(parts[1]) : viewLearn(); break;
      case 'signale': viewSigns(parts[1]); break;
      case 'signalquiz': viewSignQuiz(parts[1] === 'alle' ? undefined : parts[1]); break;
      case 'ueben': parts[1] ? viewPractice(parts[1]) : viewPracticeMenu(); break;
      case 'pruefung': viewExamIntro(); break;
      case 'rechner': viewCalc(); break;
      case 'faelle': parts[1] ? viewCase(parts[1]) : viewCasesMenu(); break;
      case 'mehr': viewMore(); break;
      default: viewHome();
    }
    if (parts[0] !== 'lernen' || !parts[1]) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', (e) => { if (exam && !exam.done) { e.preventDefault(); e.returnValue = ''; } });
  route();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
