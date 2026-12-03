/* Fallbeispiele: Verkehrssituationen von oben (Rechtsverkehr).
   Typ «order»: Fahrzeuge in der richtigen Reihenfolge antippen.
   Typ «choice»: Situation ansehen und das richtige Verhalten wählen.
   Rechtsgrundlagen: SVG, VRV (SR 741.11), SSV (SR 741.21). */
(function () {
  const C = {
    grass: '#cfe2bf', road: '#5d636b', line: '#ffffff', walk: '#9aa0a6', text: '#1a1d21',
    blue: '#1f6fd1', red: '#d93025', green: '#1e9e4a', orange: '#f08c00', violet: '#7c3aed', yellow: '#f2c200',
    tram: '#2b5fb4', bus: '#e8eaed'
  };
  const VCOL = { A: 'blue', B: 'red', C: 'green', D: 'violet' };
  let uid = 0;

  const svgWrap = (w, h, inner, label) => {
    const id = 'cs' + (++uid);
    const defs = `<defs>${Object.keys(C).map(c =>
      `<marker id="${id}-${c}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C[c]}"/></marker>`).join('')}</defs>`;
    return `<svg class="dgm case-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || ''}">${defs}${inner.replace(/MK\(/g, `url(#${id}-`).replace(/MK_END/g, ')')}</svg>`;
  };
  const arrow = (d, col, dash) => `<path d="${d}" fill="none" stroke="${C[col] || col}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" ${dash ? 'stroke-dasharray="7 5"' : ''} marker-end="MK(${col}MK_END" opacity=".95"/>`;
  const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 11}" font-weight="${o.w || 600}" fill="${o.c || C.text}" paint-order="stroke" stroke="${o.stroke || '#fff'}" stroke-width="3" stroke-linejoin="round">${t}</text>`;
  const signImg = (n, x, y, w) => window.Signs && Signs.src(n) ? `<image href="${Signs.src(n)}" x="${x}" y="${y}" width="${w}" height="${w}" preserveAspectRatio="xMidYMid meet"/>` : '';
  const dash = (x1, y1, x2, y2, col = C.line, d = '10 8', w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
  const solid = (x1, y1, x2, y2, col = C.line, w = 2.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"/>`;

  // Fahrzeug von oben; Front zeigt bei rot=0 nach oben
  function vehicle(x, y, rot, kind, col, o = {}) {
    const fill = C[col] || col;
    let w = 20, h = 34, g = '';
    if (kind === 'tram') { w = 24; h = 84; }
    if (kind === 'bus') { w = 24; h = 60; }
    if (kind === 'truck') { w = 22; h = 46; }
    if (kind === 'bike') {
      g = `<rect x="-2" y="-13" width="4" height="26" rx="2" fill="#333"/><rect x="-7" y="-8" width="14" height="3" rx="1.5" fill="#333"/>` +
        `<circle cx="0" cy="-1" r="5.5" fill="${fill}" stroke="#fff" stroke-width="1.2"/>`;
    } else if (kind === 'tram') {
      g = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="${C.tram}" stroke="rgba(0,0,0,.35)"/>` +
        `<rect x="${-w / 2 + 3}" y="${-h / 2 + 4}" width="${w - 6}" height="8" rx="2" fill="#dff0ff"/>` +
        `<rect x="${-w / 2 + 3}" y="${-h / 2 + 18}" width="${w - 6}" height="${h - 26}" rx="3" fill="#fff" opacity=".9"/>` +
        `<line x1="0" y1="${-h / 2 + 22}" x2="0" y2="${h / 2 - 10}" stroke="${C.tram}" stroke-width="2"/>`;
    } else {
      const body = kind === 'blau' ? '#ffffff' : kind === 'bus' ? C.bus : fill;
      g = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4.5" fill="${body}" stroke="rgba(0,0,0,.4)" stroke-width="1"/>` +
        `<rect x="${-w / 2 + 2.5}" y="${-h / 2 + 6}" width="${w - 5}" height="6.5" rx="1.5" fill="#bcdcf7"/>` +
        `<rect x="${-w / 2 + 2.5}" y="${h / 2 - 7}" width="${w - 5}" height="4" rx="1.2" fill="#bcdcf7" opacity=".9"/>`;
      if (kind === 'blau') g += `<rect x="${-w / 2}" y="-3" width="${w}" height="6" fill="${C.orange}"/><rect x="-7" y="${-h / 2 + 14}" width="14" height="4" rx="2" fill="#1a73e8"/>` +
        `<circle cx="-5" cy="${-h / 2 + 16}" r="4" fill="#4aa3ff" opacity=".8"/><circle cx="5" cy="${-h / 2 + 16}" r="4" fill="#4aa3ff" opacity=".8"/>`;
      if (kind === 'bus') g += `<rect x="${-w / 2 + 3}" y="${-h / 2 + 16}" width="${w - 6}" height="${h - 24}" rx="2" fill="${C.yellow}" opacity=".35"/>`;
      if (kind === 'truck') g += `<rect x="${-w / 2 + 1}" y="${-h / 2 + 15}" width="${w - 2}" height="${h - 16}" rx="2" fill="#e8eaed" stroke="rgba(0,0,0,.25)"/>`;
    }
    const bl = (side) => `<circle cx="${side * (w / 2 - 1)}" cy="${-h / 2 + 2.5}" r="3.4" fill="${C.orange}" stroke="#fff" stroke-width="1.2"/>`;
    if (o.blink === 'L') g += bl(-1);
    if (o.blink === 'R') g += bl(1);
    if (o.blink === 'all') g += [-1, 1].map(bl).join('') + [-1, 1].map(s => `<circle cx="${s * (w / 2 - 1)}" cy="${h / 2 - 2.5}" r="3.4" fill="${C.orange}" stroke="#fff" stroke-width="1.2"/>`).join('');
    return `<g transform="translate(${x} ${y}) rotate(${rot})">${g}</g>`;
  }
  const person = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><circle r="7" fill="${o.col || '#8e44ad'}" stroke="#fff" stroke-width="1.5"/><circle r="3" fill="#f5d0b0"/>` +
    (o.stick ? `<line x1="4" y1="-4" x2="14" y2="-20" stroke="#fff" stroke-width="3" stroke-linecap="round"/><line x1="4" y1="-4" x2="14" y2="-20" stroke="#d93025" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 3"/>` : '') + '</g>';
  const badge = (x, y, t, col, o = {}) => `<g class="${o.cls || ''}" ${o.attr || ''}><circle cx="${x}" cy="${y}" r="12" fill="${o.fill || '#fff'}" stroke="${C[col] || col}" stroke-width="3"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${o.tc || C.text}">${t}</text></g>`;

  // ---------- Kreuzung (für Vortritts-Reihenfolge) ----------
  // Zentrum (160,160), Strassenbreite 72, Fahrstreifen 36.
  const LANE = { nb: 178, sb: 142, eb: 178, wb: 142 };
  const ENTRY = { S: [178, 200], N: [142, 120], E: [200, 142], W: [120, 178] };
  const EXITB = { N: [178, 124], S: [142, 196], E: [196, 178], W: [124, 142] };
  const EXIT = { N: [178, 92], S: [142, 228], E: [228, 178], W: [92, 142] };
  const POS = { S: [178, 238, 0], N: [142, 82, 180], E: [238, 142, -90], W: [82, 178, 90] };
  const BADGE = { S: [214, 286], N: [106, 34], E: [286, 106], W: [34, 214] };
  const SIGNPOS = { S: [202, 204], N: [88, 86], E: [204, 88], W: [86, 202] };
  const LEFT = { S: 'W', W: 'N', N: 'E', E: 'S' };
  const RIGHT = { S: 'E', E: 'N', N: 'W', W: 'S' };
  const OPP = { S: 'N', N: 'S', E: 'W', W: 'E' };
  const target = (from, turn) => turn === 'L' ? LEFT[from] : turn === 'R' ? RIGHT[from] : OPP[from];

  function routePath(from, turn, startOffset) {
    const to = target(from, turn);
    const [px, py] = POS[from];
    const len = startOffset;
    const vert = from === 'S' || from === 'N';
    const dir = { S: [0, -1], N: [0, 1], E: [-1, 0], W: [1, 0] }[from];
    const sx = px + dir[0] * len, sy = py + dir[1] * len;
    const en = ENTRY[from], eb = EXITB[to], ex = EXIT[to];
    const ctl = vert ? [en[0], eb[1]] : [eb[0], en[1]];
    return { d: `M${sx} ${sy} L${en[0]} ${en[1]} Q${ctl[0]} ${ctl[1]} ${eb[0]} ${eb[1]} L${ex[0]} ${ex[1]}`, to };
  }

  function crossingScene(sc, order, interactive) {
    const arms = sc.arms || ['N', 'E', 'S', 'W'];
    let g = `<rect width="320" height="320" fill="${C.grass}"/>`;
    // Strassen
    const has = (a) => arms.includes(a);
    if (has('N')) g += `<rect x="124" y="0" width="72" height="160" fill="${C.road}"/>`;
    if (has('S')) g += `<rect x="124" y="160" width="72" height="160" fill="${C.road}"/>`;
    if (has('W')) g += `<rect x="0" y="124" width="160" height="72" fill="${C.road}"/>`;
    if (has('E')) g += `<rect x="160" y="124" width="160" height="72" fill="${C.road}"/>`;
    g += `<rect x="124" y="124" width="72" height="72" fill="${C.road}"/>`;
    // Mittellinien
    if (has('N')) g += dash(160, 0, 160, 116);
    if (has('S')) g += dash(160, 204, 160, 320);
    if (has('W')) g += dash(0, 160, 116, 160);
    if (has('E')) g += dash(204, 160, 320, 160);
    // fehlender Arm: Randlinie
    ['N', 'E', 'S', 'W'].filter(a => !has(a)).forEach(a => {
      if (a === 'N') g += solid(124, 126, 196, 126);
      if (a === 'S') g += solid(124, 194, 196, 194);
      if (a === 'W') g += solid(126, 124, 126, 196);
      if (a === 'E') g += solid(194, 124, 194, 196);
    });
    // Tramgeleise
    if (sc.rails) {
      const rl = (y) => solid(0, y - 5, 320, y - 5, '#c3c7cc', 1.6) + solid(0, y + 5, 320, y + 5, '#c3c7cc', 1.6);
      const rv = (x) => solid(x - 5, 0, x - 5, 320, '#c3c7cc', 1.6) + solid(x + 5, 0, x + 5, 320, '#c3c7cc', 1.6);
      if (sc.rails === 'WE') g += rl(178) + rl(142);
      if (sc.rails === 'NS') g += rv(178) + rv(142);
    }
    // Vortrittsregelung je Zufahrt
    const ctrl = sc.ctrl || {};
    Object.entries(ctrl).forEach(([a, t]) => {
      const [sx, sy] = SIGNPOS[a];
      const sign = t === 'stop' ? '3.01' : t === 'yield' ? '3.02' : t === 'main' ? '3.03' : '';
      g += `<rect x="${sx - 2}" y="${sy - 2}" width="34" height="34" rx="6" fill="#fff" opacity=".85"/>` + signImg(sign, sx, sy, 30);
      // Markierungen am Boden
      const lineAt = { S: [160, 204, 196, 204], N: [124, 116, 160, 116], E: [204, 124, 204, 160], W: [116, 160, 116, 196] }[a];
      if (t === 'stop') g += solid(...lineAt, C.line, 5);
      if (t === 'yield') {
        const [x1, y1, x2, y2] = lineAt;
        for (let i = 0; i < 5; i++) {
          const f = (i + .5) / 5, cx = x1 + (x2 - x1) * f, cy = y1 + (y2 - y1) * f;
          const rot = { S: 0, N: 180, E: -90, W: 90 }[a];
          g += `<path d="M-3.5 -3 L3.5 -3 L0 4 Z" transform="translate(${cx} ${cy}) rotate(${rot})" fill="#fff"/>`;
        }
      }
    });
    // Routen, dann Fahrzeuge
    const vs = sc.v;
    vs.forEach(v => {
      const col = v.col || VCOL[v.id];
      const off = v.kind === 'tram' ? 44 : v.kind === 'bike' ? 15 : 19;
      g += arrow(routePath(v.from, v.turn, off).d, col);
    });
    vs.forEach(v => {
      const col = v.col || VCOL[v.id];
      let [x, y, rot] = POS[v.from];
      if (v.kind === 'tram') { const d = { S: [0, 26], N: [0, -26], E: [26, 0], W: [-26, 0] }[v.from]; x += d[0]; y += d[1]; }
      const blink = v.turn === 'L' ? 'L' : v.turn === 'R' ? 'R' : '';
      const n = order ? order.indexOf(v.id) : -1;
      const [bx, by] = BADGE[v.from];
      g += `<g class="cv${interactive ? ' tap' : ''}" data-v="${v.id}">` +
        (interactive ? `<circle cx="${x}" cy="${y}" r="30" fill="transparent"/>` : '') +
        vehicle(x, y, rot, v.kind || 'car', col, { blink }) +
        badge(bx, by, n >= 0 ? n + 1 : v.id, col, n >= 0 ? { fill: C[col], tc: '#fff' } : {}) +
        (v.kind === 'blau' ? txt(bx, by + 26, 'Blaulicht + Horn', { s: 10 }) : '') +
        (v.kind === 'tram' ? txt(bx, by + 26, 'Tram', { s: 10 }) : '') +
        `</g>`;
    });
    return svgWrap(320, 320, g, 'Verzweigung von oben');
  }

  // ---------- Strecken-Szenen (für Verhaltensfragen) ----------
  // Gerade Strasse waagrecht, Fahrtrichtung der eigenen Spur: nach rechts (unten), Gegenverkehr oben.
  const straight = (o = {}) => {
    const W = 360, H = o.h || 200, y0 = o.y0 || 64, lw = 36, lanes = o.lanes || 2;
    let g = `<rect width="${W}" height="${H}" fill="${C.grass}"/>`;
    if (o.walk !== false) g += `<rect x="0" y="${y0 - 16}" width="${W}" height="16" fill="${C.walk}"/><rect x="0" y="${y0 + lanes * lw}" width="${W}" height="16" fill="${C.walk}"/>`;
    g += `<rect x="0" y="${y0}" width="${W}" height="${lanes * lw}" fill="${C.road}"/>`;
    return { g, W, H, y0, lw, lanes };
  };

  const SCENES = {
    // Zwei Linksabbieger aus entgegengesetzten Richtungen
    linkslinks: () => crossingScene({ v: [{ id: 'A', from: 'S', turn: 'L' }, { id: 'B', from: 'N', turn: 'L' }] }),

    kreisel: (o = {}) => {
      let g = `<rect width="320" height="300" fill="${C.grass}"/>` +
        `<rect x="138" y="0" width="44" height="300" fill="${C.road}"/><rect x="0" y="128" width="320" height="44" fill="${C.road}"/>` +
        `<circle cx="160" cy="150" r="78" fill="${C.road}"/><circle cx="160" cy="150" r="34" fill="${C.grass}" stroke="#fff" stroke-width="3"/>` +
        dash(160, 228, 160, 300) + dash(160, 0, 160, 72) + dash(0, 150, 82, 150) + dash(238, 150, 320, 150);
      // Wartelinien bei den Einfahrten
      const tri = (cx, cy, r) => `<path d="M-3.5 -3 L3.5 -3 L0 4 Z" transform="translate(${cx} ${cy}) rotate(${r})" fill="#fff"/>`;
      for (let i = 0; i < 4; i++) { g += tri(163 + i * 5, 232, 0) + tri(157 - i * 5, 68, 180) + tri(242, 147 - i * 5, -90) + tri(78, 153 + i * 5, 90); }
      g += `<rect x="208" y="236" width="34" height="34" rx="6" fill="#fff" opacity=".85"/>` + signImg('3.02', 210, 238, 30) +
        `<rect x="250" y="236" width="34" height="34" rx="6" fill="#fff" opacity=".85"/>` + signImg('2.41.1', 252, 238, 30);
      if (o.mode === 'vortritt') {
        // A im Kreis (kommt von links, d. h. aus Westen unten durch), B wartet an der Südeinfahrt
        g += arrow('M110 205 A78 78 0 0 0 214 200', 'blue', true);
        g += vehicle(118, 210, 128, 'car', 'blue') + badge(84, 232, 'A', 'blue');
        g += arrow('M171 238 L171 222', 'red') + vehicle(171, 262, 0, 'car', 'red') + badge(134, 282, 'B', 'red');
      } else {
        // Du (blau) fährst von Süden ein und nimmst die 2. Ausfahrt (Norden)
        g += arrow('M171 244 L171 222 A62 62 0 0 0 222 150 A62 62 0 0 0 171 80 L171 14', 'blue');
        g += vehicle(171, 268, 0, 'car', 'blue') + badge(134, 282, 'Du', 'blue');
        g += txt(286, 115, '1. Ausfahrt', { s: 10 }) + txt(210, 18, '2. Ausfahrt', { s: 10 });
      }
      return svgWrap(320, 300, g, 'Kreisverkehr');
    },

    zebra: () => {
      const s = straight();
      let g = s.g + Array.from({ length: 7 }, (_, i) => `<rect x="226" y="${s.y0 + 3 + i * 10}" width="36" height="6" fill="#fff"/>`).join('');
      g += dash(0, s.y0 + 36, 220, s.y0 + 36) + dash(268, s.y0 + 36, 360, s.y0 + 36);
      g += `<rect x="290" y="${s.y0 + 72 + 20}" width="32" height="32" rx="6" fill="#fff" opacity=".85"/>` + signImg('4.11', 291, s.y0 + 93, 30);
      g += person(244, s.y0 + 82, { col: '#8e44ad' }) + arrow(`M244 ${s.y0 + 70} L244 ${s.y0 + 52}`, 'violet', true) + txt(244, s.y0 + 116 + 18, 'wartet und will queren', { s: 10 });
      g += arrow(`M110 ${s.y0 + 54} L200 ${s.y0 + 54}`, 'blue') + vehicle(80, s.y0 + 54, 90, 'car', 'blue') + badge(52, s.y0 + 100, 'Du', 'blue');
      return svgWrap(360, 200, g, 'Fussgängerstreifen');
    },

    blind: () => {
      const s = straight();
      let g = s.g + dash(0, s.y0 + 36, 360, s.y0 + 36);
      g += person(236, s.y0 + 82, { col: '#f2c200', stick: true }) + txt(236, s.y0 + 116 + 18, 'hebt den weissen Stock', { s: 10 });
      g += arrow(`M110 ${s.y0 + 54} L196 ${s.y0 + 54}`, 'blue') + vehicle(80, s.y0 + 54, 90, 'car', 'blue') + badge(52, s.y0 + 100, 'Du', 'blue');
      return svgWrap(360, 200, g, 'Blinde Person am Strassenrand');
    },

    park: () => {
      const s = straight();
      let g = s.g + Array.from({ length: 7 }, (_, i) => `<rect x="236" y="${s.y0 + 3 + i * 10}" width="36" height="6" fill="#fff"/>`).join('');
      g += dash(0, s.y0 + 36, 230, s.y0 + 36) + dash(278, s.y0 + 36, 360, s.y0 + 36);
      // rotes Auto steht 3 m vor dem Streifen am rechten Rand
      g += vehicle(206, s.y0 + 54, 90, 'car', 'red');
      g += `<line x1="224" y1="${s.y0 + 80}" x2="236" y2="${s.y0 + 80}" stroke="${C.text}" stroke-width="1.5"/>` +
        `<line x1="224" y1="${s.y0 + 75}" x2="224" y2="${s.y0 + 85}" stroke="${C.text}" stroke-width="1.5"/><line x1="236" y1="${s.y0 + 75}" x2="236" y2="${s.y0 + 85}" stroke="${C.text}" stroke-width="1.5"/>` +
        txt(230, s.y0 + 116 + 18, '3 m', { s: 12, w: 800 });
      g += badge(180, s.y0 + 100, '?', 'red');
      return svgWrap(360, 200, g, 'Auto kurz vor dem Fussgängerstreifen');
    },

    bus: () => {
      const s = straight();
      let g = s.g + dash(0, s.y0 + 36, 360, s.y0 + 36);
      // Haltestellenmarkierung (gelb) und Bus mit Blinker links
      g += `<rect x="196" y="${s.y0 + 38}" width="110" height="32" fill="none" stroke="${C.yellow}" stroke-width="2.5"/>` + txt(251, s.y0 + 59, 'BUS', { s: 13, w: 800, c: C.yellow, stroke: C.road });
      g += vehicle(258, s.y0 + 54, 90, 'bus', 'bus', { blink: 'L' }) + txt(258, s.y0 + 116 + 18, 'Linienbus blinkt links', { s: 10 });
      g += `<rect x="318" y="${s.y0 + 74}" width="10" height="12" fill="${C.green}"/>`;
      g += arrow(`M86 ${s.y0 + 54} L150 ${s.y0 + 54}`, 'blue') + vehicle(56, s.y0 + 54, 90, 'car', 'blue') + badge(30, s.y0 + 100, 'Du', 'blue');
      g += txt(60, 30, 'innerorts', { s: 12, w: 700, a: 'start' });
      return svgWrap(360, 200, g, 'Bus an der Haltestelle');
    },

    sicherheitslinie: () => {
      const s = straight();
      let g = s.g + solid(0, s.y0 + 36, 360, s.y0 + 36, '#fff', 3);
      g += vehicle(220, s.y0 + 54, 90, 'truck', 'green') + txt(220, s.y0 + 116 + 18, 'langsamer Traktor', { s: 10 });
      g += vehicle(120, s.y0 + 54, 90, 'car', 'blue') + badge(92, s.y0 + 100, 'Du', 'blue');
      g += arrow(`M140 ${s.y0 + 46} C170 ${s.y0 + 20} 250 ${s.y0 + 20} 280 ${s.y0 + 46}`, 'red', true) + txt(210, s.y0 + 12, '?', { s: 16, w: 800, c: C.red });
      g += txt(16, 28, 'Sicherheitslinie (durchgezogen)', { s: 11, w: 700, a: 'start' });
      return svgWrap(360, 200, g, 'Überholen bei Sicherheitslinie');
    },

    rettungsgasse: () => {
      const W = 360, H = 220;
      let g = `<rect width="${W}" height="${H}" fill="${C.grass}"/><rect x="0" y="40" width="${W}" height="128" fill="${C.road}"/>` +
        solid(0, 42, W, 42, '#fff', 2) + dash(0, 84, W, 84, '#fff', '14 10') + solid(0, 128, W, 128, '#fff', 2.5) + txt(300, 152, 'Pannenstreifen', { s: 9, c: '#fff', stroke: C.road });
      // Stau: links und rechts je Kolonne
      [90, 150, 210, 270].forEach((x, i) => { g += vehicle(x, 63, 90, 'car', i % 2 ? 'violet' : 'green') + vehicle(x - 18, 106, 90, 'car', i % 2 ? 'orange' : 'blue'); });
      g += vehicle(26, 85, 90, 'blau', 'blau') + txt(30, 190, 'Ambulanz naht', { s: 10, a: 'start' });
      g += txt(W / 2, 22, 'Autobahn, 2 Fahrstreifen, Stau', { s: 12, w: 700 });
      return svgWrap(W, H, g, 'Stau auf der Autobahn');
    },

    tramstop: () => {
      const s = straight({ h: 210 });
      let g = s.g + dash(0, s.y0 + 36, 360, s.y0 + 36);
      g += solid(0, s.y0 + 49, 360, s.y0 + 49, '#c3c7cc', 1.6) + solid(0, s.y0 + 59, 360, s.y0 + 59, '#c3c7cc', 1.6);
      g += vehicle(250, s.y0 + 54, 90, 'tram', 'tram');
      g += person(236, s.y0 + 80) + person(262, s.y0 + 78, { col: '#e67e22' }) + arrow(`M250 ${s.y0 + 74} L250 ${s.y0 + 92}`, 'violet', true);
      g += txt(250, s.y0 + 124, 'Haltestelle ohne Schutzinsel:', { s: 10 }) + txt(250, s.y0 + 137, 'Fahrgäste steigen auf die Fahrbahn aus', { s: 10 });
      g += vehicle(108, s.y0 + 54, 90, 'car', 'blue') + badge(80, s.y0 + 100, 'Du', 'blue') + arrow(`M128 ${s.y0 + 54} L190 ${s.y0 + 54}`, 'blue', true);
      return svgWrap(360, 210, g, 'Tram an der Haltestelle');
    },

    kolonnen: () => {
      const W = 360, H = 200;
      let g = `<rect width="${W}" height="${H}" fill="${C.grass}"/><rect x="0" y="50" width="${W}" height="100" fill="${C.road}"/>` +
        solid(0, 52, W, 52, '#fff', 2) + dash(0, 90, W, 90, '#fff', '14 10') + solid(0, 132, W, 132, '#fff', 2.5);
      [70, 150, 230, 310].forEach(x => { g += vehicle(x, 71, 90, 'car', 'green'); });
      g += txt(190, 40, 'linke Kolonne: langsam', { s: 10 });
      g += vehicle(130, 111, 90, 'car', 'blue') + badge(100, 170, 'Du', 'blue') + arrow('M150 111 L290 111', 'blue') + vehicle(40, 111, 90, 'car', 'orange');
      g += txt(W - 6, 186, 'dichter Verkehr: parallele Kolonnen', { s: 10, a: 'end' });
      return svgWrap(W, H, g, 'Parallele Kolonnen auf der Autobahn');
    },

    pilot: () => {
      const W = 360, H = 210;
      let g = `<rect width="${W}" height="${H}" fill="${C.grass}"/><rect x="0" y="60" width="${W}" height="84" fill="${C.road}"/>` +
        solid(0, 62, W, 62, '#fff', 2) + dash(0, 102, W, 102, '#fff', '14 10') + solid(0, 142, W, 142, '#fff', 2);
      // Baustelle voraus
      for (let i = 0; i < 5; i++) g += `<path d="M${270 + i * 16} ${126 - i * 9} l6 -12 l6 12 z" fill="${C.orange}" stroke="#fff" stroke-width="1"/>`;
      g += `<rect x="300" y="152" width="34" height="34" rx="6" fill="#fff" opacity=".9"/>` + signImg('1.14', 302, 154, 30);
      g += vehicle(110, 122, 90, 'car', 'blue') + badge(80, 172, 'Du', 'blue') + arrow('M130 122 L220 122', 'blue', true);
      // Anzeige im Cockpit
      g += `<g transform="translate(118 8)"><rect width="150" height="40" rx="10" fill="#0d1222"/><circle cx="20" cy="20" r="9" fill="${C.red}"/><text x="20" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">!</text>` +
        `<text x="36" y="17" font-size="10.5" font-weight="800" fill="#fff">Bitte übernehmen</text><text x="36" y="31" font-size="9" fill="#cfd6e4">Hände ans Lenkrad</text></g>`;
      g += `<path d="M150 48 L130 104" stroke="#0d1222" stroke-width="1.5" stroke-dasharray="3 3"/>`;
      g += txt(12, 200, 'Autobahnpilot aktiv', { s: 11, w: 700, a: 'start' });
      return svgWrap(W, H, g, 'Autobahnpilot fordert zur Übernahme auf');
    },

    totwinkel: () => {
      const W = 360, H = 200;
      let g = `<rect width="${W}" height="${H}" fill="${C.grass}"/><rect x="0" y="50" width="${W}" height="100" fill="${C.road}"/>` +
        solid(0, 52, W, 52, '#fff', 2) + dash(0, 92, W, 92, '#fff', '14 10') + solid(0, 132, W, 132, '#fff', 2.5);
      // Sichtbereich Spiegel (grün) und toter Winkel (rot)
      g += `<path d="M150 100 L20 58 L20 88 Z" fill="${C.green}" opacity=".25"/><path d="M150 100 L60 60 L130 60 Z" fill="${C.red}" opacity=".28"/>`;
      g += vehicle(170, 112, 90, 'car', 'blue', { blink: 'L' }) + badge(170, 162, 'Du', 'blue');
      g += vehicle(108, 70, 90, 'bike', 'orange') + txt(108, 44, 'Motorrad im toten Winkel', { s: 10 });
      g += arrow('M195 112 C230 112 240 72 290 72', 'blue', true);
      g += txt(12, 192, 'grün: im Spiegel sichtbar · rot: toter Winkel', { s: 9.5, a: 'start' });
      return svgWrap(W, H, g, 'Fahrstreifenwechsel und toter Winkel');
    },

    parkapp: () => {
      const W = 360, H = 220;
      let g = `<rect width="${W}" height="${H}" fill="#c9ccd1"/>`;
      // Parkfelder
      for (let i = 0; i < 5; i++) g += `<rect x="${40 + i * 60}" y="20" width="56" height="96" fill="none" stroke="#fff" stroke-width="3"/>`;
      g += vehicle(68, 66, 0, 'car', 'green') + vehicle(248, 66, 0, 'car', 'violet') + vehicle(308, 66, 0, 'car', 'red');
      // eigenes Auto parkiert rückwärts ins freie Feld
      g += vehicle(160, 150, 160, 'car', 'blue') + arrow('M156 132 C152 118 155 100 158 82', 'blue', true);
      g += person(255, 170, { col: '#1f6fd1' }) + txt(255, 198, 'Du mit dem Handy', { s: 10 });
      g += `<rect x="266" y="150" width="10" height="16" rx="2" fill="#222"/>`;
      g += person(176, 100, { col: '#e67e22' }) + txt(92, 132, 'Kind läuft hinter das Auto', { s: 10 }) + arrow('M196 100 L186 100', 'orange');
      g += txt(12, 212, 'Parkieren per App: Auto fährt ohne Fahrer ins Feld', { s: 10, w: 700, a: 'start' });
      return svgWrap(W, H, g, 'Einparken per App');
    },
    bahn: () => {
      const s = straight();
      let g = s.g + dash(0, s.y0 + 36, 360, s.y0 + 36);
      g += `<rect x="236" y="0" width="30" height="200" fill="#8d7b68" opacity=".5"/>` + solid(244, 0, 244, 200, '#555', 3) + solid(258, 0, 258, 200, '#555', 3);
      g += `<rect x="210" y="${s.y0 + 78}" width="12" height="40" fill="#333"/><circle cx="216" cy="${s.y0 + 90}" r="5" fill="#ff3b30"/><circle cx="216" cy="${s.y0 + 105}" r="5" fill="#ff3b30" opacity=".25"/>` +
        `<circle cx="216" cy="${s.y0 + 90}" r="10" fill="#ff3b30" opacity=".25"/>`;
      g += txt(216, s.y0 + 134, 'blinkt rot', { s: 10 });
      g += vehicle(110, s.y0 + 54, 90, 'car', 'blue') + badge(82, s.y0 + 100, 'Du', 'blue') + arrow(`M130 ${s.y0 + 54} L196 ${s.y0 + 54}`, 'blue', true);
      return svgWrap(360, 200, g, 'Bahnübergang mit rotem Blinklicht');
    }
  };

  // ---------- Fälle ----------
  const CASES = [
    // Reihenfolge an Verzweigungen
    { id: 'o1', type: 'order', title: 'Rechtsvortritt', scene: { v: [{ id: 'A', from: 'S', turn: 'S' }, { id: 'B', from: 'E', turn: 'S' }] },
      answer: ['B', 'A'], exp: 'Keine Signale: Es gilt der Rechtsvortritt (Art. 36 Abs. 2 SVG). B kommt für A von rechts und fährt zuerst.' },
    { id: 'o2', type: 'order', title: 'Linksabbiegen', scene: { v: [{ id: 'A', from: 'S', turn: 'L' }, { id: 'B', from: 'N', turn: 'S' }] },
      answer: ['B', 'A'], exp: 'Wer links abbiegt, lässt dem Gegenverkehr den Vortritt (Art. 36 Abs. 3 SVG). B fährt zuerst, dann biegt A ab.' },
    { id: 'o3', type: 'order', title: 'Drei Fahrzeuge ohne Signale', scene: { v: [{ id: 'A', from: 'S', turn: 'L' }, { id: 'B', from: 'N', turn: 'S' }, { id: 'C', from: 'E', turn: 'S' }] },
      answer: ['B', 'C', 'A'], exp: 'B hat für C den Rechtsvortritt. C kommt für A von rechts. A biegt links ab und muss zudem dem Gegenverkehr B den Vortritt lassen. Also: B, C, A.' },
    { id: 'o4', type: 'order', title: 'Rechtsvortritt in der Kette', scene: { v: [{ id: 'A', from: 'S', turn: 'S' }, { id: 'B', from: 'E', turn: 'S' }, { id: 'C', from: 'N', turn: 'R' }] },
      answer: ['C', 'B', 'A'], exp: 'C kommt für B von rechts, B kommt für A von rechts. A wartet, bis B gefahren ist, B wartet auf C. Also: C, B, A.' },
    { id: 'o5', type: 'order', title: 'Kein Vortritt', scene: { ctrl: { S: 'yield', N: 'yield' }, v: [{ id: 'A', from: 'S', turn: 'S' }, { id: 'B', from: 'W', turn: 'S' }] },
      answer: ['B', 'A'], exp: 'Das Signal «Kein Vortritt» geht dem Rechtsvortritt vor. Obwohl B von links kommt, muss A warten.' },
    { id: 'o6', type: 'order', title: 'Hauptstrasse mit Linksabbieger', scene: { arms: ['N', 'E', 'W'], ctrl: { W: 'main', E: 'main', N: 'stop' }, v: [{ id: 'A', from: 'W', turn: 'L' }, { id: 'B', from: 'E', turn: 'S' }, { id: 'C', from: 'N', turn: 'L' }] },
      answer: ['B', 'A', 'C'], exp: 'A und B sind auf der Hauptstrasse und haben Vortritt vor C (Stop). Unter sich gilt: Der Linksabbieger A lässt dem Gegenverkehr B den Vortritt. Also: B, A, C.' },
    { id: 'o7', type: 'order', title: 'Zwei Nebenstrassen', scene: { ctrl: { W: 'main', E: 'main', S: 'yield', N: 'yield' }, v: [{ id: 'A', from: 'S', turn: 'S' }, { id: 'B', from: 'N', turn: 'L' }, { id: 'C', from: 'W', turn: 'S' }] },
      answer: ['C', 'A', 'B'], exp: 'C fährt auf der Hauptstrasse und hat Vortritt. A und B kommen beide aus Nebenstrassen; unter sich gelten die allgemeinen Regeln (Art. 15 Abs. 2 VRV): Der Linksabbieger B lässt dem Gegenverkehr A den Vortritt. Also: C, A, B.' },
    { id: 'o8', type: 'order', title: 'T-Verzweigung mit Stop', scene: { arms: ['E', 'S', 'W'], ctrl: { W: 'main', E: 'main', S: 'stop' }, v: [{ id: 'A', from: 'S', turn: 'L' }, { id: 'B', from: 'W', turn: 'S' }, { id: 'C', from: 'E', turn: 'L' }] },
      answer: ['B', 'C', 'A'], exp: 'B und C sind auf der Hauptstrasse. Der Linksabbieger C lässt dem Gegenverkehr B den Vortritt. A muss beim Stop anhalten und wartet auf beide. Also: B, C, A.' },
    { id: 'o9', type: 'order', title: 'Tram', scene: { rails: 'WE', v: [{ id: 'A', from: 'S', turn: 'S' }, { id: 'T', from: 'W', turn: 'S', kind: 'tram', col: 'tram' }] },
      answer: ['T', 'A'], exp: 'Schienenfahrzeuge haben grundsätzlich Vortritt (Art. 38 SVG), auch wenn sie von links kommen. Nur auf einer Nebenstrasse muss das Tram dem Verkehr auf der Hauptstrasse den Vortritt lassen (Art. 45 Abs. 2 VRV).' },
    { id: 'o10', type: 'order', title: 'Blaulicht', scene: { v: [{ id: 'A', from: 'E', turn: 'S' }, { id: 'B', from: 'S', turn: 'S', kind: 'blau', col: 'orange' }] },
      answer: ['B', 'A'], exp: 'Fahrzeuge mit Blaulicht und Wechselklanghorn haben immer Vortritt (Art. 16 Abs. 1 VRV), auch wenn sie von links kommen. A lässt B durch.' },
    { id: 'o11', type: 'order', title: 'Hauptstrasse und Rechtsabbieger', scene: { arms: ['N', 'S', 'W'], ctrl: { N: 'main', S: 'main', W: 'yield' }, v: [{ id: 'A', from: 'W', turn: 'L' }, { id: 'B', from: 'N', turn: 'S' }, { id: 'C', from: 'S', turn: 'L' }] },
      answer: ['B', 'C', 'A'], exp: 'B und C fahren auf der Hauptstrasse. C biegt links ab und lässt dem Gegenverkehr B den Vortritt. A kommt aus der Nebenstrasse mit «Kein Vortritt», kreuzt beide Fahrbahnen und wartet auf B und C. Also: B, C, A.' },

    // Verhalten in Situationen
    { id: 'c1', type: 'choice', title: 'Zwei Linksabbieger', scene: 'linkslinks', q: 'A und B wollen beide nach links abbiegen. Wer fährt zuerst?',
      opts: ['A, weil B ihm entgegenkommt', 'B, weil er für A von rechts kommt', 'Beide gleichzeitig: Sie kreuzen sich links'], c: [2],
      exp: 'Wollen Fahrzeuge aus entgegengesetzten Richtungen beide nach links abbiegen, haben sie sich links zu kreuzen (Art. 13 Abs. 4 VRV): Sie fahren gleichzeitig und Fahrerseite an Fahrerseite aneinander vorbei, wie die Pfeile zeigen. Die Kurve darf dabei nicht geschnitten werden.' },
    { id: 'c2', type: 'choice', title: 'Kreisverkehr', scene: ['kreisel', { mode: 'vortritt' }], q: 'A fährt im Kreisel, B möchte einfahren. Wer hat Vortritt?',
      opts: ['B, weil A für ihn von links kommt', 'A, weil Fahrzeuge im Kreisel Vortritt haben', 'Wer zuerst da ist'], c: [1],
      exp: 'Vor der Einfahrt in den Kreisel muss man den im Kreis von links herannahenden Fahrzeugen den Vortritt lassen (Art. 41b Abs. 1 VRV). Der Kreisel ist mit «Kein Vortritt» signalisiert.' },
    { id: 'c3', type: 'choice', title: 'Blinken im Kreisel', scene: 'kreisel', q: 'Du nimmst die 2. Ausfahrt. Wie zeigst du die Richtung an?',
      opts: ['Beim Einfahren links blinken', 'Beim Einfahren nicht blinken, vor dem Verlassen rechts blinken', 'Gar nicht blinken'], c: [1],
      exp: 'Beim Einfahren und bei der Fahrt im Kreis (ohne Fahrstreifenwechsel) muss man die Richtung nicht anzeigen. Das Verlassen des Kreisels muss angezeigt werden (Art. 41b Abs. 2 VRV).' },
    { id: 'c4', type: 'choice', title: 'Fussgängerstreifen', scene: 'zebra', q: 'Eine Fussgängerin wartet am Streifen und will ersichtlich queren. Was tust du?',
      opts: ['Anhalten und sie queren lassen', 'Weiterfahren, sie ist ja noch nicht auf dem Streifen', 'Hupen und langsam weiterfahren'], c: [0],
      exp: 'Vor Fussgängerstreifen ohne Verkehrsregelung musst du Fussgängern den Vortritt gewähren, die bereits auf dem Streifen sind oder davor warten und ersichtlich queren wollen (Art. 6 Abs. 1 VRV).' },
    { id: 'c5', type: 'choice', title: 'Weisser Stock', scene: 'blind', q: 'Eine blinde Person hält den weissen Stock hoch. Hier gibt es keinen Fussgängerstreifen. Was gilt?',
      opts: ['Sie hat keinen Vortritt, weil kein Streifen da ist', 'Du musst ihr den Vortritt gewähren und anhalten', 'Hupen, damit sie dich hört'], c: [1],
      exp: 'Unbegleiteten Blinden ist der Vortritt stets zu gewähren, wenn sie durch Hochhalten des weissen Stockes anzeigen, dass sie queren wollen (Art. 6 Abs. 4 VRV).' },
    { id: 'c6', type: 'choice', title: 'Halten vor dem Fussgängerstreifen', scene: 'park', q: 'Darf das rote Auto hier, 3 m vor dem Fussgängerstreifen, halten?',
      opts: ['Ja, für kurze Zeit', 'Ja, solange der Motor läuft', 'Nein, näher als 5 m vor dem Streifen ist Halten verboten'], c: [2],
      exp: 'Halten ist verboten auf dem Fussgängerstreifen und, wo keine Halteverbotslinie markiert ist, näher als 5 m davor (Art. 18 Abs. 2 Bst. e VRV). Wo Halten verboten ist, ist auch Parkieren verboten.' },
    { id: 'c7', type: 'choice', title: 'Bus fährt weg', scene: 'bus', q: 'Innerorts blinkt ein Linienbus an der Haltestelle links, um wegzufahren. Was tust du?',
      opts: ['Schnell noch vorbeifahren', 'Tempo mässigen und nötigenfalls anhalten, damit der Bus wegfahren kann', 'Hupen, damit der Bus wartet'], c: [1],
      exp: 'Innerorts musst du einem Linienbus, der an einer gekennzeichneten Haltestelle das Wegfahren anzeigt, die Wegfahrt ermöglichen. Ausnahme: Haltestelle am linken Fahrbahnrand (Art. 17 Abs. 5 VRV).' },
    { id: 'c8', type: 'choice', title: 'Sicherheitslinie', scene: 'sicherheitslinie', q: 'Vor dir fährt ein langsamer Traktor. Die Mittellinie ist durchgezogen. Darfst du überholen?',
      opts: ['Ja, wenn kein Gegenverkehr kommt', 'Nein, die Sicherheitslinie darf nicht überfahren werden', 'Ja, Traktoren darf man immer überholen'], c: [1],
      exp: 'Eine Sicherheitslinie darf weder überfahren noch überquert werden (Art. 73 Abs. 6 SSV). Überholen ist hier nicht möglich.' },
    { id: 'c9', type: 'choice', title: 'Rettungsgasse', scene: 'rettungsgasse', q: 'Stau mit Schritttempo auf der Autobahn. Wie bildest du die Rettungsgasse?',
      opts: ['Alle fahren auf den Pannenstreifen', 'Linker Fahrstreifen weicht nach links aus, rechter nach rechts', 'Erst, wenn das Blaulicht direkt hinter mir ist'], c: [1],
      exp: 'Bei Schritttempo oder Stillstand auf Autobahnen und Autostrassen mit mindestens zwei Fahrstreifen muss zwischen dem äussersten linken und dem rechts danebenliegenden Fahrstreifen eine freie Gasse gebildet werden, schon bevor ein Einsatzfahrzeug kommt (Art. 36 Abs. 7 VRV).' },
    { id: 'c10', type: 'choice', title: 'Tramhaltestelle', scene: 'tramstop', q: 'Das Tram hält an einer Haltestelle ohne Schutzinsel. Fahrgäste steigen auf die Fahrbahn aus. Was tust du?',
      opts: ['Halten, bis die Fahrgäste die Fahrbahn freigegeben haben', 'Langsam zwischen den Fahrgästen durchfahren', 'Links am Tram vorbeifahren'], c: [0],
      exp: 'Müssen Fahrgäste bei Haltestellen ohne Schutzinsel auf die Verkehrsseite aussteigen, so müssen die Fahrzeuge auf dieser Strassenhälfte halten, bis die Fahrbahn frei ist (Art. 25 Abs. 3 VRV).' },
    { id: 'c11', type: 'choice', title: 'Parallele Kolonnen', scene: 'kolonnen', q: 'Dichter Verkehr in parallelen Kolonnen, die linke Kolonne ist langsamer. Was ist erlaubt?',
      opts: ['In deiner Kolonne rechts an den Fahrzeugen vorbeifahren', 'Nach links ausschwenken und vor dem langsamen Auto wieder einbiegen', 'Über den Pannenstreifen vorfahren'], c: [0],
      exp: 'Beim Fahren in parallelen Kolonnen ist das Rechtsvorbeifahren gestattet. Rechtsüberholen durch Ausschwenken und Wiedereinbiegen ist verboten (Art. 8 Abs. 3 VRV). Der Pannenstreifen ist kein Fahrstreifen.' },
    { id: 'c12', type: 'choice', title: 'Bahnübergang', scene: 'bahn', q: 'Am Bahnübergang blinkt das rote Licht, die Schranke ist noch offen. Was tust du?',
      opts: ['Schnell noch überqueren, die Schranke ist offen', 'Anhalten: Rotes Blinklicht bedeutet Halt', 'Langsam überqueren und nach links und rechts schauen'], c: [1],
      exp: 'Rotes Blinklicht am Bahnübergang bedeutet «Halt» (Art. 93 Abs. 2 SSV), auch wenn die Schranke noch offen ist. Ein Zug nähert sich.' },
    { id: 'c13', type: 'choice', title: 'Autobahnpilot', scene: 'pilot', q: 'Der genehmigte Autobahnpilot fährt. Vor einer Baustelle fordert er dich auf, zu übernehmen. Was tust du?',
      opts: ['Sofort die Hände ans Lenkrad und selbst weiterfahren', 'Noch die Nachricht fertig lesen, das Auto fährt ja', 'Nichts, das System schafft die Baustelle schon'], c: [0],
      exp: 'Bei einer Übernahmeaufforderung musst du die Fahrzeugbedienung sofort wieder selbst ausüben. Auch bei aktivem Autobahnpilot darfst du nichts tun, was die Übernahme verzögert (Art. 23 Abs. 3 und 4 VAF).' },
    { id: 'c14', type: 'choice', title: 'Totwinkelwarner', scene: 'totwinkel', q: 'Du willst nach links wechseln. Der Totwinkelwarner leuchtet nicht, im Spiegel siehst du nichts. Was tust du?',
      opts: ['Sofort wechseln, das System warnt ja sonst', 'Schulterblick: Im toten Winkel kann trotzdem jemand sein', 'Länger blinken und dann ohne Blick wechseln'], c: [1],
      exp: 'Ein Totwinkelwarner erkennt nicht alles, schnelle Motorräder oder Velos können fehlen. Vor jedem Fahrstreifenwechsel: Spiegel, Schulterblick, blinken. Den Verkehr auf dem anderen Fahrstreifen nicht behindern.' },
    { id: 'c15', type: 'choice', title: 'Einparken per App', scene: 'parkapp', q: 'Dein Auto parkiert per App selbständig ein. Ein Kind läuft hinter das Auto. Was tust du?',
      opts: ['Das Manöver sofort abbrechen', 'Nichts, die Sensoren erkennen das Kind sicher', 'Weiterlaufen lassen und dem Kind zurufen'], c: [0],
      exp: 'Beim Einparkassistenten darfst du aussteigen, wenn das System es vorsieht. Du musst das Manöver aber überwachen und bei Bedarf abbrechen (Art. 3 Abs. 3bis VRV).' }
  ];

  function render(cs, state) {
    if (cs.type === 'order') return crossingScene(cs.scene, state && state.order, state && state.interactive);
    const [name, opt] = Array.isArray(cs.scene) ? cs.scene : [cs.scene];
    return SCENES[name](opt);
  }

  window.Cases = { list: CASES, render, crossingScene, target, OPP, RIGHT, LEFT };
})();
