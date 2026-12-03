/* Erklär-Grafiken für die Lektionen (Ansicht von oben, Rechtsverkehr). */
(function () {
  const C = {
    grass: '#cfe2bf', road: '#5d636b', line: '#ffffff', yellow: '#f2c200',
    blue: '#1f6fd1', red: '#d93025', green: '#1e9e4a', orange: '#f08c00', text: '#1a1d21', bad: '#d93025', ok: '#1e9e4a'
  };
  let uid = 0;

  const svg = (vb, inner, label) => {
    const id = 'dg' + (++uid);
    const defs = `<defs>${['blue', 'red', 'green', 'orange', 'text', 'line'].map(c =>
      `<marker id="${id}-${c}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C[c]}"/></marker>`).join('')}</defs>`;
    return `<svg class="dgm" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || ''}">${defs}${inner.replace(/MK\(/g, `url(#${id}-`).replace(/MK_END/g, ')')}</svg>`;
  };
  // Pfeil (Marker über Platzhalter MK(farbe)MK_END)
  const arrow = (d, col, dash) => `<path d="${d}" fill="none" stroke="${C[col]}" stroke-width="3.2" stroke-linecap="round" ${dash ? 'stroke-dasharray="7 5"' : ''} marker-end="MK(${col}MK_END"/>`;
  // Auto von oben, Front zeigt bei rot=0 nach oben
  const car = (x, y, rot, col, opts = {}) => {
    const fill = C[col] || col;
    const w = opts.w || 18, h = opts.h || 30;
    let g = `<g transform="translate(${x} ${y}) rotate(${rot})">` +
      `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="rgba(0,0,0,.35)" stroke-width="1"/>` +
      `<rect x="${-w / 2 + 2.5}" y="${-h / 2 + 6}" width="${w - 5}" height="6" rx="1.5" fill="#dff0ff"/>` +
      `<rect x="${-w / 2 + 2.5}" y="${h / 2 - 7}" width="${w - 5}" height="4" rx="1.2" fill="#dff0ff" opacity=".85"/>`;
    if (opts.cross) g += `<rect x="-2" y="-2" width="4" height="12" fill="${C.red}"/><rect x="-6" y="2" width="12" height="4" fill="${C.red}"/>`;
    if (opts.blinkR) g += `<circle cx="${w / 2 - 1}" cy="${-h / 2 + 2}" r="3" fill="${C.orange}" stroke="#fff" stroke-width="1"/>`;
    if (opts.blinkAll) g += [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => `<circle cx="${a * (w / 2 - 1)}" cy="${b * (h / 2 - 2)}" r="2.8" fill="${C.orange}" stroke="#fff" stroke-width="1"/>`).join('');
    return g + '</g>';
  };
  const badge = (x, y, t, col) => `<g><circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="${C[col] || col}" stroke-width="2.5"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="${C.text}">${t}</text></g>`;
  const label = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 11}" font-weight="${o.w || 600}" fill="${o.c || C.text}" paint-order="stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${t}</text>`;
  const signImg = (n, x, y, w) => window.Signs && Signs.src(n) ? `<image href="${Signs.src(n)}" x="${x}" y="${y}" width="${w}" height="${w}" preserveAspectRatio="xMidYMid meet"/>` : '';
  const dashH = (x1, x2, y, col = C.line, dash = '10 8', w = 2) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const dashV = (y1, y2, x, col = C.line, dash = '10 8', w = 2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const bg = (w, h) => `<rect width="${w}" height="${h}" fill="${C.grass}"/>`;

  // Kreuzung: Strassen 50 breit, Zentrum (150,110)
  const crossing = (withLines = true) => bg(300, 220) +
    `<rect x="0" y="85" width="300" height="50" fill="${C.road}"/><rect x="125" y="0" width="50" height="220" fill="${C.road}"/>` +
    (withLines ? dashH(0, 120, 110) + dashH(180, 300, 110) + dashV(0, 80, 150) + dashV(140, 220, 150) : '');

  const D = {};

  D.rechtsvortritt = () => svg('0 0 300 220', crossing() +
    arrow('M162 150 L162 40', 'blue') + arrow('M195 97 L60 97', 'red') +
    car(162, 178, 0, 'blue') + car(222, 97, -90, 'red') +
    badge(240, 72, '1', 'red') + badge(186, 190, '2', 'blue') +
    label(240, 125, 'kommt von rechts', { s: 10 }) +
    label(60, 30, 'Keine Signale', { s: 12, w: 700, a: 'start' }) + label(60, 45, '→ Rechtsvortritt', { s: 12, a: 'start' }),
    'Rechtsvortritt: Das rote Auto kommt von rechts und fährt zuerst.');

  D.hauptstrasse = () => svg('0 0 300 220', bg(300, 220) +
    `<rect x="0" y="60" width="300" height="50" fill="${C.road}"/><rect x="125" y="110" width="50" height="110" fill="${C.road}"/>` +
    dashH(0, 300, 85) + dashV(130, 220, 150) +
    // Wartelinie (Dreiecke) + Längslinie
    Array.from({ length: 5 }, (_, i) => `<path d="M${152 + i * 4.6} 116 l4 0 l-2 6 z" fill="#fff"/>`).join('') +
    `<line x1="150" y1="114" x2="150" y2="130" stroke="#fff" stroke-width="2"/>` +
    signImg('3.03', 18, 8, 42) + signImg('3.02', 182, 140, 40) +
    arrow('M40 97 L280 97', 'red') + arrow('M162 140 L162 122', 'blue') +
    car(70, 97, 90, 'red') + car(162, 160, 0, 'blue') +
    badge(70, 130, '1', 'red') + badge(138, 178, '2', 'blue') +
    label(205, 205, 'Wartelinie: hier nötigenfalls warten', { s: 10 }) +
    label(65, 26, 'Hauptstrasse = Vortritt', { s: 11, a: 'start' }),
    'Hauptstrasse hat Vortritt, die Nebenstrasse mit «Kein Vortritt» wartet.');

  D.linksabbiegen = () => svg('0 0 300 220', crossing() +
    arrow('M162 150 C162 112 150 97 70 97', 'blue') + arrow('M138 60 L138 200', 'red') +
    car(162, 178, 0, 'blue', { blinkR: false }) + car(138, 38, 180, 'red') +
    `<circle cx="154" cy="165" r="3" fill="${C.orange}" stroke="#fff"/>` +
    badge(112, 38, '1', 'red') + badge(186, 190, '2', 'blue') +
    label(232, 60, 'Gegenverkehr', { s: 11 }) + label(232, 74, 'hat Vortritt', { s: 11 }) +
    label(70, 160, 'Linksabbieger', { s: 11 }) + label(70, 174, 'wartet', { s: 11 }),
    'Linksabbiegen: Dem Gegenverkehr den Vortritt lassen.');

  D.kreisel = () => svg('0 0 300 240', bg(300, 240) +
    `<rect x="128" y="0" width="44" height="240" fill="${C.road}"/><rect x="0" y="93" width="300" height="44" fill="${C.road}"/>` +
    `<circle cx="150" cy="115" r="72" fill="${C.road}"/><circle cx="150" cy="115" r="30" fill="${C.grass}" stroke="#fff" stroke-width="3"/>` +
    // Wartelinien an den Einfahrten
    Array.from({ length: 4 }, (_, i) => `<path d="M${151 + i * 5} 190 l4.2 0 l-2.1 6 z" fill="#fff"/>`).join('') +
    arrow('M161 205 L161 168 A51.2 51.2 0 0 0 161 64 L161 14', 'blue') +
    arrow('M96 133 A51.2 51.2 0 0 0 150 166.5', 'red') +
    car(161, 222, 0, 'blue') + car(104, 147, 135, 'red') +
    `<circle cx="170" cy="40" r="5" fill="${C.orange}" stroke="#fff" stroke-width="1.5"/>` +
    badge(82, 165, '1', 'red') + badge(186, 222, '2', 'blue') +
    label(232, 36, 'Ausfahrt: rechts blinken', { s: 11 }) +
    label(238, 205, 'Einfahrt: nicht blinken,', { s: 10.5 }) + label(238, 218, 'Vortritt von links!', { s: 10.5 }) +
    signImg('2.41.1', 6, 6, 40) + signImg('3.02', 50, 6, 40),
    'Kreisverkehr: Fahrzeuge im Kreis (von links) haben Vortritt; beim Verlassen rechts blinken.');

  D.rettungsgasse = () => {
    const lanes = (x0, n) => {
      let s = `<rect x="${x0}" y="0" width="${n * 40}" height="210" fill="${C.road}"/>` +
        `<line x1="${x0 + 2}" y1="0" x2="${x0 + 2}" y2="210" stroke="#fff" stroke-width="2"/><line x1="${x0 + n * 40 - 2}" y1="0" x2="${x0 + n * 40 - 2}" y2="210" stroke="#fff" stroke-width="2"/>`;
      for (let i = 1; i < n; i++) s += dashV(0, 210, x0 + i * 40, 'rgba(255,255,255,.55)');
      return s;
    };
    let s = bg(320, 230) + lanes(30, 2) + lanes(170, 3);
    // 2 Fahrstreifen: links nach links, rechts nach rechts
    [40, 95, 150].forEach(y => { s += car(42, y, 0, 'blue') + car(98, y + 12, 0, 'orange'); });
    // 3 Fahrstreifen: links nach links, Mitte und rechts nach rechts
    [40, 95, 150].forEach(y => { s += car(182, y + 6, 0, 'blue') + car(236, y, 0, 'orange') + car(276, y + 14, 0, 'green'); });
    s += car(70, 195, 0, '#ffffff', { cross: true, w: 20, h: 34 }) + car(209, 195, 0, '#ffffff', { cross: true, w: 20, h: 34 });
    s += arrow('M70 175 L70 18', 'red', true) + arrow('M209 175 L209 18', 'red', true);
    s += label(80, 226, '2 Fahrstreifen', { s: 11 }) + label(230, 226, '3 Fahrstreifen', { s: 11 });
    return svg('0 0 320 232', s, 'Rettungsgasse zwischen dem äussersten linken und dem rechts daneben liegenden Fahrstreifen.');
  };

  D.reissverschluss = () => {
    let s = bg(300, 210) + `<rect x="105" y="0" width="90" height="210" fill="${C.road}"/>` +
      `<path d="M105 0 L105 210 M195 0 L195 210" stroke="#fff" stroke-width="2"/>` +
      `<rect x="100" y="0" width="50" height="70" fill="${C.grass}"/><path d="M150 0 L150 70 L105 110" stroke="#fff" stroke-width="2" fill="none"/>` +
      dashV(80, 210, 150, 'rgba(255,255,255,.7)');
    s += car(172, 40, 0, 'green') + car(172, 110, 0, 'green') + car(172, 175, 0, 'green');
    s += car(128, 125, 0, 'blue') + car(128, 175, 0, 'blue');
    s += arrow('M128 105 C128 90 172 88 172 72', 'blue');
    s += label(60, 60, 'Fahrstreifen', { s: 11 }) + label(60, 74, 'endet', { s: 11 }) +
      label(250, 95, 'abwechselnd', { s: 11 }) + label(250, 109, 'einfügen lassen', { s: 11 }) +
      label(60, 160, 'Erst kurz vor', { s: 11 }) + label(60, 174, 'der Verengung', { s: 11 }) + label(60, 188, 'wechseln', { s: 11 });
    return svg('0 0 300 210', s, 'Reissverschluss: Am Ende des Fahrstreifens abwechselnd einfügen.');
  };

  D.rechtsvorbeifahren = () => {
    const road = (x0) => `<rect x="${x0}" y="0" width="80" height="210" fill="${C.road}"/>` +
      `<path d="M${x0 + 2} 0 V210 M${x0 + 78} 0 V210" stroke="#fff" stroke-width="2"/>` + dashV(0, 210, x0 + 40);
    let s = bg(320, 238) + road(30) + road(200);
    s += car(50, 40, 0, 'orange') + car(50, 95, 0, 'orange') + car(50, 150, 0, 'orange');
    s += car(90, 185, 0, 'blue') + arrow('M90 165 L90 20', 'green');
    s += car(220, 40, 0, 'orange') + car(220, 120, 0, 'orange');
    s += car(220, 190, 0, 'blue') + `<path d="M220 172 C220 150 260 150 260 120 C260 92 220 92 220 70" fill="none" stroke="${C.red}" stroke-width="3" stroke-dasharray="7 5"/>`;
    s += `<g stroke="${C.red}" stroke-width="5" stroke-linecap="round"><line x1="282" y1="104" x2="304" y2="126"/><line x1="304" y1="104" x2="282" y2="126"/></g>`;
    s += `<g stroke="${C.green}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M118 112 l7 8 l14 -16"/></g>`;
    s += label(70, 220, 'Rechts vorbeifahren:', { s: 10.5, c: C.ok }) + label(70, 232, 'erlaubt', { s: 10.5, c: C.ok }) + label(240, 220, 'Ausschwenken und', { s: 10.5, c: C.bad }) + label(240, 232, 'Wiedereinbiegen: verboten', { s: 10.5, c: C.bad });
    return svg('0 0 320 238', s, 'Rechtsvorbeifahren im Kolonnenverkehr erlaubt, Rechtsüberholen durch Ausschwenken verboten.');
  };

  D.halten = () => {
    // 1 m = 5 px, Fahrtrichtung unten: nach rechts
    let s = bg(360, 200) + `<rect x="0" y="40" width="360" height="70" fill="${C.road}"/><rect x="250" y="110" width="50" height="90" fill="${C.road}"/>` +
      `<rect x="0" y="110" width="250" height="14" fill="#b8b8b8"/><rect x="300" y="110" width="60" height="14" fill="#b8b8b8"/>` +
      dashH(0, 360, 75);
    // Fussgängerstreifen
    for (let i = 0; i < 7; i++) s += `<rect x="60" y="${43 + i * 9.5}" width="24" height="5.5" fill="${C.yellow}"/>`;
    // Verbotszonen
    const zone = (x1, x2, col, op = .55) => `<rect x="${x1}" y="96" width="${x2 - x1}" height="13" fill="${col}" opacity="${op}"/>`;
    s += zone(35, 84, C.red) + zone(225, 250, C.red) + zone(300, 325, C.red) + zone(110, 210, C.orange, .6);
    s += `<rect x="158" y="113" width="4" height="22" fill="#444"/><rect x="150" y="128" width="20" height="14" rx="2" fill="#ffd400" stroke="#333"/>` +
      `<text x="160" y="139" text-anchor="middle" font-size="9" font-weight="700">H</text>`;
    s += car(180, 88, 90, 'blue');
    s += label(48, 32, '5 m', { s: 11 }) + label(237, 32, '5 m', { s: 11 }) + label(313, 32, '5 m', { s: 11 }) + label(160, 32, '10 m | 10 m', { s: 11 });
    s += `<path d="M35 36 H84 M225 36 H250 M300 36 H325 M110 36 H210" stroke="${C.text}" stroke-width="1" opacity=".5"/>`;
    s += label(60, 160, 'Fussgängerstreifen:', { s: 10.5 }) + label(60, 173, 'kein Halten auf und', { s: 10.5, w: 500 }) + label(60, 186, '5 m davor*', { s: 10.5, w: 500 });
    s += label(160, 160, 'Bus-Haltestelle:', { s: 10.5 }) + label(160, 173, 'nur Ein-/Aussteigen', { s: 10.5, w: 500 });
    s += label(330, 160, 'Verzweigung:', { s: 10.5, a: 'end' }) + label(330, 173, 'kein Halten 5 m', { s: 10.5, w: 500, a: 'end' }) + label(330, 186, 'vor und nach', { s: 10.5, w: 500, a: 'end' });
    return svg('0 0 360 200', s, 'Halteverbote bei Fussgängerstreifen und Verzweigungen, Haltestelle 10 m.');
  };

  D.anhalteweg = () => {
    const rows = [[30, 9, 9], [50, 15, 25], [80, 24, 64], [100, 30, 100], [120, 36, 144]];
    const sc = 1.3; let s = `<rect width="340" height="200" fill="#f6f7f9"/>`;
    rows.forEach(([v, r, b], i) => {
      const y = 22 + i * 34;
      s += `<text x="6" y="${y + 13}" font-size="11.5" font-weight="700" fill="${C.text}">${v} km/h</text>` +
        `<rect x="68" y="${y}" width="${r * sc}" height="18" fill="${C.blue}"/><rect x="${68 + r * sc}" y="${y}" width="${b * sc}" height="18" fill="${C.red}"/>` +
        `<text x="${72 + (r + b) * sc}" y="${y + 13}" font-size="12" font-weight="700" fill="${C.text}">${r + b} m</text>`;
    });
    s += `<rect x="62" y="186" width="10" height="10" fill="${C.blue}"/><text x="76" y="195" font-size="10.5" fill="${C.text}">Reaktionsweg (1 s)</text>` +
      `<rect x="180" y="186" width="10" height="10" fill="${C.red}"/><text x="194" y="195" font-size="10.5" fill="${C.text}">Bremsweg (normal)</text>`;
    return svg('0 0 340 200', s, 'Anhalteweg = Reaktionsweg + Bremsweg bei verschiedenen Geschwindigkeiten.');
  };

  D.abstand = () => {
    let s = bg(340, 120) + `<rect x="0" y="35" width="340" height="50" fill="${C.road}"/>` + dashH(0, 340, 37, '#fff', '0', 1.5) + dashH(0, 340, 83, '#fff', '0', 1.5);
    s += `<circle cx="200" cy="20" r="14" fill="#2f7d32"/><rect x="197" y="22" width="6" height="12" fill="#6d4c41"/>`;
    s += car(250, 60, 90, 'orange') + car(110, 60, 90, 'blue');
    s += `<path d="M125 98 H235" stroke="${C.text}" stroke-width="1.5"/><path d="M125 92 v12 M235 92 v12" stroke="${C.text}" stroke-width="1.5"/>`;
    s += label(180, 114, '«einundzwanzig, zweiundzwanzig» = 2 Sekunden', { s: 11 });
    s += `<line x1="200" y1="35" x2="200" y2="85" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>`;
    return svg('0 0 340 120', s, 'Zwei-Sekunden-Abstand mit einem festen Punkt messen.');
  };

  D.pannensignal = () => {
    let s = bg(340, 120) + `<rect x="0" y="30" width="340" height="56" fill="${C.road}"/>` + dashH(0, 340, 58);
    s += car(300, 72, 90, 'blue', { blinkAll: true });
    s += `<path d="M62 82 l9 -16 l9 16 z" fill="#fff" stroke="${C.red}" stroke-width="3" stroke-linejoin="round"/>`;
    s += arrow('M0 72 L38 72', 'line');
    s += `<path d="M71 96 H300" stroke="${C.text}" stroke-width="1.5"/><path d="M71 90 v12 M300 90 v12" stroke="${C.text}" stroke-width="1.5"/>`;
    s += label(185, 114, 'mind. 50 m, bei schnellem Verkehr (Autobahn) mind. 100 m', { s: 10.5 });
    s += label(71, 22, 'Pannensignal', { s: 11 }) + label(300, 22, 'Warnblinker', { s: 11 });
    return svg('0 0 340 120', s, 'Pannensignal mindestens 50 m bzw. 100 m hinter dem Fahrzeug.');
  };

  D.totwinkel = () => {
    let s = `<rect width="320" height="200" fill="#f6f7f9"/>`;
    // Lastwagen (rechts abbiegend) mit grossem toten Winkel rechts
    s += `<path d="M150 70 L150 200 L230 200 L230 95 Z" fill="${C.red}" opacity=".22"/>`;
    s += `<path d="M110 20 L150 20 L150 0 L110 0 Z" fill="${C.red}" opacity=".22"/>`;
    s += `<rect x="108" y="22" width="44" height="40" rx="5" fill="#90a4ae" stroke="#455a64"/><rect x="108" y="64" width="44" height="120" rx="3" fill="#cfd8dc" stroke="#455a64"/>`;
    s += `<rect x="112" y="26" width="36" height="9" rx="2" fill="#dff0ff"/>`;
    s += `<circle cx="152" cy="47" r="3" fill="${C.orange}" stroke="#fff"/>`;
    // Velo im toten Winkel
    s += `<g transform="translate(180 120)"><circle cx="0" cy="-12" r="7" fill="none" stroke="${C.text}" stroke-width="2"/><circle cx="0" cy="12" r="7" fill="none" stroke="${C.text}" stroke-width="2"/><line x1="0" y1="-12" x2="0" y2="12" stroke="${C.text}" stroke-width="2"/><circle cx="0" cy="0" r="4" fill="${C.blue}"/></g>`;
    s += arrow('M130 20 C130 5 150 -2 175 0', 'orange');
    s += label(255, 130, 'Toter Winkel:', { s: 11 }) + label(255, 144, 'Velo ist für den', { s: 11, w: 500 }) + label(255, 158, 'Chauffeur unsichtbar', { s: 11, w: 500 });
    s += label(55, 110, 'Lastwagen', { s: 11 }) + label(55, 124, 'biegt rechts ab', { s: 11, w: 500 });
    return svg('0 0 320 200', s, 'Toter Winkel rechts neben einem Lastwagen.');
  };

  D.fussgaenger = () => {
    let s = bg(320, 170) + `<rect x="0" y="45" width="320" height="80" fill="${C.road}"/><rect x="0" y="25" width="320" height="20" fill="#b8b8b8"/><rect x="0" y="125" width="320" height="20" fill="#b8b8b8"/>` + dashH(0, 140, 85) + dashH(185, 320, 85);
    for (let i = 0; i < 8; i++) s += `<rect x="145" y="${48 + i * 9.6}" width="36" height="5.6" fill="${C.yellow}"/>`;
    s += `<g transform="translate(163 136)"><circle r="6" fill="${C.green}"/><text y="4" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">F</text></g>`;
    s += car(95, 105, 90, 'blue') + arrow('M60 105 L118 105', 'blue');
    s += `<path d="M135 92 v26" stroke="${C.red}" stroke-width="4"/>`;
    s += label(163, 162, 'wartet und will ersichtlich queren → anhalten!', { s: 10.5 });
    s += label(70, 16, 'Fussgänger haben Vortritt', { s: 11, a: 'start' });
    return svg('0 0 320 170', s, 'Vortritt für Fussgänger am Fussgängerstreifen.');
  };

  // Sensoren eines modernen Autos (von oben)
  D.sensoren = () => {
    let s = bg(340, 250) + `<rect x="0" y="60" width="340" height="130" fill="${C.road}"/>` + dashH(0, 340, 125, C.line, '14 10');
    // Erfassungsbereiche
    s += `<path d="M196 158 L330 128 L330 188 Z" fill="${C.blue}" opacity=".22"/>`;            // Radar vorne (weit, schmal)
    s += `<path d="M190 158 L270 110 L270 206 Z" fill="${C.green}" opacity=".25"/>`;          // Kamera (mittel, breit)
    s += `<path d="M110 146 L20 118 L44 146 Z" fill="${C.orange}" opacity=".35"/><path d="M110 170 L20 198 L44 170 Z" fill="${C.orange}" opacity=".35"/>`; // Totwinkel hinten
    s += `<ellipse cx="150" cy="158" rx="66" ry="34" fill="none" stroke="${C.red}" stroke-width="1.6" stroke-dasharray="4 4"/>`; // Ultraschall
    s += car(150, 158, 90, 'blue', { w: 22, h: 72 });
    s += label(300, 122, 'Radar', { s: 10 }) + label(300, 134, 'bis weit voraus', { s: 9, w: 500 });
    s += label(248, 222, 'Kamera: Spuren,', { s: 10 }) + label(248, 234, 'Signale, Personen', { s: 10 });
    s += label(46, 104, 'Totwinkel-', { s: 10 }) + label(46, 116, 'Radar', { s: 10 });
    s += label(150, 210, 'Ultraschall: nur wenige Meter', { s: 10 });
    s += label(10, 30, 'Was die Assistenzsysteme «sehen»', { s: 12, w: 700, a: 'start' }) + label(10, 46, 'Schnee, Schmutz und Gegenlicht stören die Sensoren', { s: 10, w: 500, a: 'start' });
    return svg('0 0 340 250', s, 'Sensoren eines Autos mit Assistenzsystemen.');
  };

  // ABS: blockierte Räder rutschen geradeaus, mit ABS bleibt das Auto lenkbar
  D.abs = () => {
    let s = bg(340, 230) + `<rect x="0" y="20" width="340" height="80" fill="${C.road}"/><rect x="0" y="130" width="340" height="80" fill="${C.road}"/>`;
    const obst = (y) => `<rect x="262" y="${y - 12}" width="22" height="24" rx="3" fill="${C.orange}" stroke="#7a4a00"/>`;
    // ohne ABS
    s += obst(72) + `<path d="M58 72 L250 72" stroke="#1b1b1b" stroke-width="5" opacity=".55" stroke-dasharray="2 3"/>` + car(250, 72, 90, 'red') + car(50, 72, 90, 'red') +
      label(10, 14, 'Ohne ABS: Räder blockieren, das Auto rutscht geradeaus', { s: 10.5, w: 700, a: 'start' }) + label(170, 96, 'Bremsspur, Lenken wirkungslos', { s: 9.5, w: 500 });
    // mit ABS
    s += obst(182) + arrow('M70 182 C150 182 200 150 300 146', 'green') + car(50, 182, 90, 'green') +
      label(10, 124, 'Mit ABS: Räder drehen weiter, du kannst ausweichen', { s: 10.5, w: 700, a: 'start' }) + label(140, 204, 'Bremse voll drücken und gleichzeitig lenken', { s: 9.5, w: 500 });
    return svg('0 0 340 230', s, 'Vollbremsung mit und ohne ABS.');
  };

  // Stufen der Automatisierung
  D.stufen = () => {
    const rows = [
      ['0–1', 'Assistiert', 'z. B. Tempomat, Notbremse', 'Du fährst und überwachst', C.ok],
      ['2', 'Teilautomatisiert', 'Spurhalten + Abstand zusammen', 'Hände am Lenkrad, du überwachst', C.ok],
      ['3', 'Autobahnpilot', 'genehmigtes System, nur Autobahn', 'Hände weg erlaubt, übernahmebereit', C.orange],
      ['4–5', 'Führerlos', 'genehmigte Strecken, mit Operator', 'Kein Fahrer an Bord nötig', C.blue]
    ];
    let s = `<rect width="340" height="238" fill="#f7f8fb"/>`;
    rows.forEach(([lv, t, ex, you, col], i) => {
      const y = 12 + i * 56;
      s += `<rect x="10" y="${y}" width="320" height="48" rx="10" fill="#fff" stroke="#e1e4ea"/>` +
        `<rect x="10" y="${y}" width="58" height="48" rx="10" fill="${col}"/><rect x="58" y="${y}" width="10" height="48" fill="${col}"/>` +
        `<text x="39" y="${y + 22}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Stufe</text><text x="39" y="${y + 38}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${lv}</text>` +
        `<text x="78" y="${y + 16}" font-size="12" font-weight="800" fill="${C.text}">${t}</text><text x="78" y="${y + 30}" font-size="10" fill="#555">${ex}</text>` +
        `<text x="78" y="${y + 43}" font-size="10" font-weight="700" fill="${col}">→ ${you}</text>`;
    });
    return svg('0 0 340 238', s, 'Stufen der Fahrautomatisierung.');
  };

  window.Diagrams = D;
  window.dgm = (name, caption) => D[name] ? `<figure class="diagram">${D[name]()}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>` : '';
})();
