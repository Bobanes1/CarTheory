/* Schweizer Strassensignale als SVG (vereinfachte Darstellung, Farben gemäss SSV). */
(function () {
  const RED = '#d52b1e';
  const BLUE = '#1f5fae';
  const GREEN = '#00843d';
  const YELLOW = '#f6c400';
  const BLACK = '#111';

  const svg = (inner, vb = '0 0 100 100') =>
    `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;

  // --- Grundformen -------------------------------------------------------
  const danger = (p) => svg(
    `<polygon points="50,6 96,88 4,88" fill="${RED}" stroke="${RED}" stroke-width="6" stroke-linejoin="round"/>` +
    `<polygon points="50,22 83,82 17,82" fill="#fff"/>` + p);

  const yieldSign = () => svg(
    `<polygon points="4,10 96,10 50,92" fill="${RED}" stroke="${RED}" stroke-width="6" stroke-linejoin="round"/>` +
    `<polygon points="19,18 81,18 50,74" fill="#fff"/>`);

  const ring = (p) => svg(
    `<circle cx="50" cy="50" r="46" fill="${RED}"/><circle cx="50" cy="50" r="35" fill="#fff"/>` + p);

  const blueRound = (p) => svg(
    `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="45" fill="${BLUE}"/>` + p);

  const square = (p, color = BLUE) => svg(
    `<rect x="3" y="3" width="94" height="94" rx="8" fill="#fff"/>` +
    `<rect x="6" y="6" width="88" height="88" rx="6" fill="${color}"/>` + p);

  const arrowUp = (cx, top, bottom, color = '#fff', shaft = 10, head = 26, headH = 20) =>
    `<rect x="${cx - shaft / 2}" y="${top + headH - 1}" width="${shaft}" height="${bottom - top - headH + 1}" fill="${color}"/>` +
    `<polygon points="${cx},${top} ${cx + head / 2},${top + headH} ${cx - head / 2},${top + headH}" fill="${color}"/>`;

  // Kreisverkehr: drei Pfeile im Gegenuhrzeigersinn (Rechtsverkehr)
  const roundaboutArrows = (cx, cy, r, color, w) => {
    let out = '';
    for (let k = 0; k < 3; k++) {
      const start = (90 + k * 120) * Math.PI / 180; // Startwinkel
      const end = start - 75 * Math.PI / 180;       // Gegenuhrzeigersinn auf dem Bildschirm
      const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
      const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
      out += `<path d="M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 0 0 ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
      // Pfeilspitze tangential (Bewegungsrichtung: abnehmender Winkel)
      const tx = Math.sin(end), ty = -Math.cos(end); // Tangente in Bewegungsrichtung
      const nx = Math.cos(end), ny = Math.sin(end);
      const L = w * 1.9, B = w * 1.3;
      const tip = [x2 + tx * L, y2 + ty * L];
      const a = [x2 + nx * B, y2 + ny * B];
      const b = [x2 - nx * B, y2 - ny * B];
      out += `<polygon points="${tip.map(n => n.toFixed(2)).join(',')} ${a.map(n => n.toFixed(2)).join(',')} ${b.map(n => n.toFixed(2)).join(',')}" fill="${color}"/>`;
    }
    return out;
  };

  const car = (cx, color) =>
    `<path d="M${cx - 11} 50 L${cx - 8} 40 H${cx + 8} L${cx + 11} 50 Z" fill="${color}"/>` +
    `<rect x="${cx - 13}" y="49" width="26" height="13" rx="3" fill="${color}"/>` +
    `<rect x="${cx - 12}" y="61" width="6" height="6" rx="1" fill="${color}"/>` +
    `<rect x="${cx + 6}" y="61" width="6" height="6" rx="1" fill="${color}"/>` +
    `<rect x="${cx - 6}" y="43" width="12" height="6" fill="#fff" opacity=".85"/>`;

  const octagon = () => {
    const pts = (r) => Array.from({ length: 8 }, (_, i) => {
      const a = (22.5 + i * 45) * Math.PI / 180;
      return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
    }).join(' ');
    return svg(`<polygon points="${pts(48)}" fill="#fff"/><polygon points="${pts(45)}" fill="${RED}"/>` +
      `<text x="50" y="60" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="27" fill="#fff">STOP</text>`);
  };

  const diamond = (end) => svg(
    `<polygon points="50,3 97,50 50,97 3,50" fill="#fff" stroke="#333" stroke-width="1.5"/>` +
    `<polygon points="50,16 84,50 50,84 16,50" fill="${YELLOW}"/>` +
    (end ? `<clipPath id="dm"><polygon points="50,3 97,50 50,97 3,50"/></clipPath>` +
      `<g clip-path="url(#dm)" stroke="#333" stroke-width="3">` +
      [-24, -12, 0, 12, 24].map(o => `<line x1="${20 + o}" y1="${80 + o}" x2="${80 + o}" y2="${20 + o}"/>`).join('') + `</g>` : ''));

  const num = (n, color = BLACK, size = 38) =>
    `<text x="50" y="${50 + size * 0.36}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${size}" fill="${color}">${n}</text>`;

  // --- Katalog ----------------------------------------------------------
  const SIGNS = {
    // Gefahrensignale
    andere_gefahren: {
      name: 'Andere Gefahren', group: 'Gefahrensignale',
      desc: 'Warnt vor einer Gefahr, für die es kein eigenes Signal gibt. Oft mit Zusatztafel, die die Gefahr bezeichnet.',
      svg: () => danger(`<rect x="46" y="40" width="8" height="28" rx="2" fill="${BLACK}"/><circle cx="50" cy="75" r="4.5" fill="${BLACK}"/>`)
    },
    lichtsignale: {
      name: 'Lichtsignale', group: 'Gefahrensignale',
      desc: 'Kündigt eine Lichtsignalanlage an, die man nicht frühzeitig sehen kann.',
      svg: () => danger(`<rect x="41" y="44" width="18" height="37" rx="4" fill="${BLACK}"/>` +
        `<circle cx="50" cy="52" r="4.5" fill="${RED}"/><circle cx="50" cy="62.5" r="4.5" fill="${YELLOW}"/><circle cx="50" cy="73" r="4.5" fill="#1aa64a"/>`)
    },
    rechtsvortritt: {
      name: 'Verzweigung mit Rechtsvortritt', group: 'Gefahrensignale',
      desc: 'Kündigt eine Verzweigung an, an der der Rechtsvortritt gilt: Fahrzeuge von rechts haben Vortritt.',
      svg: () => danger(`<g stroke="${BLACK}" stroke-width="7" stroke-linecap="butt"><line x1="39" y1="50" x2="61" y2="78"/><line x1="61" y1="50" x2="39" y2="78"/></g>`)
    },
    strasse_ohne_vortritt: {
      name: 'Verzweigung mit Strasse ohne Vortritt', group: 'Gefahrensignale',
      desc: 'Kündigt eine Verzweigung an, an der du Vortritt hast. Die einmündenden Strassen haben keinen Vortritt.',
      svg: () => danger(`<rect x="45.5" y="42" width="9" height="40" fill="${BLACK}"/><rect x="34" y="59" width="32" height="4" fill="${BLACK}"/>`)
    },
    gegenverkehr: {
      name: 'Gegenverkehr', group: 'Gefahrensignale',
      desc: 'Warnt davor, dass nach einem Abschnitt mit Einbahnverkehr oder auf einem Fahrstreifen wieder mit Gegenverkehr zu rechnen ist.',
      svg: () => danger(
        `<rect x="54.5" y="53" width="5" height="29" fill="${BLACK}"/><polygon points="57,43 63,55 51,55" fill="${BLACK}"/>` +
        `<rect x="40.5" y="46" width="5" height="27" fill="${BLACK}"/><polygon points="43,82 49,71 37,71" fill="${BLACK}"/>`)
    },
    kreisverkehr_gefahr: {
      name: 'Kreisverkehr', group: 'Gefahrensignale',
      desc: 'Kündigt einen Kreisverkehrsplatz an. Im Kreisel fährt man im Gegenuhrzeigersinn; wer im Kreisel fährt, hat Vortritt.',
      svg: () => danger(roundaboutArrows(50, 63, 12.5, BLACK, 4.2))
    },
    // Vortrittssignale
    stop: {
      name: 'Stop', group: 'Vortrittssignale',
      desc: 'Anhalten an der Haltelinie ist immer Pflicht, auch wenn kein Verkehr kommt. Danach dem Verkehr auf der Querstrasse den Vortritt gewähren.',
      svg: octagon
    },
    kein_vortritt: {
      name: 'Kein Vortritt', group: 'Vortrittssignale',
      desc: 'Den Fahrzeugen auf der Querstrasse den Vortritt gewähren. Anhalten nur, wenn es nötig ist (Wartelinie).',
      svg: yieldSign
    },
    hauptstrasse: {
      name: 'Hauptstrasse', group: 'Vortrittssignale',
      desc: 'Du fährst auf einer Hauptstrasse und hast an Verzweigungen Vortritt (ausser es ist anders signalisiert).',
      svg: () => diamond(false)
    },
    ende_hauptstrasse: {
      name: 'Ende der Hauptstrasse', group: 'Vortrittssignale',
      desc: 'Die Hauptstrasse endet. Der Vortritt wird anders geregelt, in der Regel gilt danach wieder der Rechtsvortritt.',
      svg: () => diamond(true)
    },
    // Verbotssignale
    fahrverbot: {
      name: 'Allgemeines Fahrverbot in beiden Richtungen', group: 'Vorschriftssignale',
      desc: 'Verbot für alle Fahrzeuge (auch Velos) in beiden Richtungen. Fahrräder dürfen gestossen werden.',
      svg: () => ring('')
    },
    einfahrt_verboten: {
      name: 'Einfahrt verboten', group: 'Vorschriftssignale',
      desc: 'Einfahrt für alle Fahrzeuge verboten, z.B. am Ende einer Einbahnstrasse.',
      svg: () => svg(`<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="45" fill="${RED}"/><rect x="20" y="42" width="60" height="16" fill="#fff"/>`)
    },
    tempo30: { name: 'Höchstgeschwindigkeit 30', group: 'Vorschriftssignale', desc: 'Höchstens 30 km/h.', svg: () => ring(num(30)) },
    tempo50: { name: 'Höchstgeschwindigkeit 50', group: 'Vorschriftssignale', desc: 'Höchstens 50 km/h.', svg: () => ring(num(50)) },
    tempo80: { name: 'Höchstgeschwindigkeit 80', group: 'Vorschriftssignale', desc: 'Höchstens 80 km/h.', svg: () => ring(num(80)) },
    tempo100: { name: 'Höchstgeschwindigkeit 100', group: 'Vorschriftssignale', desc: 'Höchstens 100 km/h.', svg: () => ring(num(100, BLACK, 32)) },
    ende_tempo60: {
      name: 'Ende der Höchstgeschwindigkeit 60', group: 'Vorschriftssignale',
      desc: 'Die signalisierte Höchstgeschwindigkeit endet. Ab hier gilt wieder die allgemeine Höchstgeschwindigkeit (z.B. 80 km/h ausserorts).',
      svg: () => svg(`<circle cx="50" cy="50" r="46" fill="#fff" stroke="#777" stroke-width="2"/>` + num(60, '#888') +
        `<clipPath id="ec"><circle cx="50" cy="50" r="45"/></clipPath><g clip-path="url(#ec)" stroke="#222" stroke-width="2.5">` +
        [-12, -6, 0, 6, 12].map(o => `<line x1="${18 + o}" y1="${82 + o}" x2="${82 + o}" y2="${18 + o}"/>`).join('') + `</g>`)
    },
    ueberholverbot: {
      name: 'Überholen verboten', group: 'Vorschriftssignale',
      desc: 'Das Überholen von Motorwagen ist verboten.',
      svg: () => ring(car(36, RED) + car(64, BLACK))
    },
    parkverbot: {
      name: 'Parkieren verboten', group: 'Vorschriftssignale',
      desc: 'Parkieren verboten. Halten (Ein-/Aussteigenlassen, Güterumschlag) ist erlaubt.',
      svg: () => svg(`<circle cx="50" cy="50" r="46" fill="${RED}"/><circle cx="50" cy="50" r="35" fill="${BLUE}"/>` +
        `<line x1="25.3" y1="25.3" x2="74.7" y2="74.7" stroke="${RED}" stroke-width="9"/>`)
    },
    halteverbot: {
      name: 'Halten verboten', group: 'Vorschriftssignale',
      desc: 'Jedes freiwillige Halten ist verboten, also auch kurzes Ein- oder Aussteigenlassen. Verkehrsbedingtes Anhalten, etwa im Stau, ist erlaubt.',
      svg: () => svg(`<circle cx="50" cy="50" r="46" fill="${RED}"/><circle cx="50" cy="50" r="35" fill="${BLUE}"/>` +
        `<g stroke="${RED}" stroke-width="9"><line x1="25.3" y1="25.3" x2="74.7" y2="74.7"/><line x1="74.7" y1="25.3" x2="25.3" y2="74.7"/></g>`)
    },
    // Gebotssignale
    geradeaus: {
      name: 'Vorgeschriebene Fahrtrichtung geradeaus', group: 'Vorschriftssignale',
      desc: 'Weiterfahren nur geradeaus erlaubt.',
      svg: () => blueRound(arrowUp(50, 20, 80))
    },
    hindernis_rechts: {
      name: 'Hindernis rechts umfahren', group: 'Vorschriftssignale',
      desc: 'Das Hindernis (z.B. eine Verkehrsinsel) muss rechts umfahren werden.',
      svg: () => blueRound(`<g transform="rotate(135 50 50)">${arrowUp(50, 18, 82)}</g>`)
    },
    kreisel: {
      name: 'Kreisverkehrsplatz', group: 'Vorschriftssignale',
      desc: 'Im Kreisverkehr im Gegenuhrzeigersinn fahren. Meist zusammen mit «Kein Vortritt»: Wer im Kreisel fährt, hat Vortritt.',
      svg: () => blueRound(roundaboutArrows(50, 50, 22, '#fff', 6))
    },
    // Hinweissignale
    autobahn: {
      name: 'Autobahn', group: 'Hinweissignale',
      desc: 'Beginn der Autobahn. Grün ist in der Schweiz die Farbe für Autobahnen und Autostrassen.',
      svg: () => square(
        `<rect x="12" y="30" width="76" height="9" fill="#fff"/><rect x="16" y="39" width="5" height="10" fill="#fff"/><rect x="79" y="39" width="5" height="10" fill="#fff"/>` +
        `<polygon points="20,86 45,86 47,52 41,52" fill="#fff"/><polygon points="55,86 80,86 59,52 53,52" fill="#fff"/>`, GREEN)
    },
    einbahn: {
      name: 'Einbahnstrasse', group: 'Hinweissignale',
      desc: 'Fahren nur in Pfeilrichtung erlaubt. Ausnahmen (z.B. für Velos) werden mit Zusatztafel signalisiert.',
      svg: () => square(arrowUp(50, 16, 84, '#fff', 14, 34, 24))
    },
    sackgasse: {
      name: 'Sackgasse', group: 'Hinweissignale',
      desc: 'Die Strasse hat keine Durchfahrt.',
      svg: () => square(`<rect x="42" y="34" width="16" height="52" fill="#fff"/><rect x="26" y="20" width="48" height="14" fill="${RED}"/>`)
    },
    parkieren: {
      name: 'Parkieren gestattet', group: 'Hinweissignale',
      desc: 'Hier darf parkiert werden. Zusatztafeln können Einschränkungen angeben (z.B. Parkscheibe, Gebühr).',
      svg: () => square(`<text x="50" y="76" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="66" fill="#fff">P</text>`)
    },
    ortstafel: {
      name: 'Ortsbeginn auf Hauptstrassen', group: 'Hinweissignale',
      desc: 'Blaue Ortstafel = Beginn einer Ortschaft an einer Hauptstrasse. Auf Nebenstrassen ist die Ortstafel weiss mit schwarzer Schrift.',
      svg: () => svg(`<rect x="2" y="2" width="156" height="56" rx="6" fill="#fff"/><rect x="5" y="5" width="150" height="50" rx="4" fill="${BLUE}"/>` +
        `<text x="80" y="38" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#fff">Musterdorf</text>`, '0 0 160 60')
    },
    zone30: {
      name: 'Zonensignal Tempo-30-Zone', group: 'Hinweissignale',
      desc: 'Beginn einer Tempo-30-Zone: Höchstens 30 km/h, in der Regel Rechtsvortritt, Fussgänger dürfen die Fahrbahn überall überqueren (ohne Vortritt).',
      svg: () => svg(`<rect x="2" y="2" width="86" height="116" rx="6" fill="#fff" stroke="#333" stroke-width="2"/>` +
        `<text x="45" y="30" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="${BLACK}">ZONE</text>` +
        `<circle cx="45" cy="75" r="32" fill="${RED}"/><circle cx="45" cy="75" r="24" fill="#fff"/>` +
        `<text x="45" y="86" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="30" fill="${BLACK}">30</text>`, '0 0 90 120')
    },
    andreaskreuz: {
      name: 'Andreaskreuz (Bahnübergang)', group: 'Gefahrensignale',
      desc: 'Steht unmittelbar vor einem Bahnübergang. Bei Rotlicht oder sich schliessenden Schranken anhalten. Der Zug hat immer Vortritt.',
      svg: () => svg(`<g transform="rotate(35 50 50)"><rect x="4" y="42" width="92" height="16" fill="${RED}"/><rect x="7" y="45" width="86" height="10" fill="#fff"/></g>` +
        `<g transform="rotate(-35 50 50)"><rect x="4" y="42" width="92" height="16" fill="${RED}"/><rect x="7" y="45" width="86" height="10" fill="#fff"/></g>`)
    }
  };

  // Lichtsignal-Darstellung für den Lernteil
  function trafficLight(state) {
    const on = { red: state.includes('r'), yellow: state.includes('y'), green: state.includes('g') };
    const c = (cy, col, lit) => `<circle cx="25" cy="${cy}" r="11" fill="${lit ? col : '#3a3a3a'}"/>`;
    return svg(`<rect x="6" y="4" width="38" height="92" rx="8" fill="#1b1b1b"/>` +
      c(24, '#e53935', on.red) + c(50, '#fbc02d', on.yellow) + c(76, '#43a047', on.green), '0 0 50 100');
  }

  window.Signs = {
    all: SIGNS,
    render(id) { const s = SIGNS[id]; return s ? s.svg() : ''; },
    trafficLight
  };
})();
