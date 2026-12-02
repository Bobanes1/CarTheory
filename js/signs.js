/* Zugriff auf die offiziellen Signalbilder (js/signdata.js, Quelle: SSV Anhang 2)
   und die Lichtsignal-Grafik für den Lernteil. */
(function () {
  const GROUPS = [
    { id: '1', title: 'Gefahrensignale', icon: '⚠️', info: 'Rot umrandetes Dreieck: Sie warnen vor Gefahren. Ausserorts stehen sie 150–250 m, innerorts kurz vor der Gefahrenstelle (sonst mit Distanztafel). Auf Autobahnen bei der Gefahrenstelle oder höchstens 100 m davor, zusätzlich 500–1000 m vorher mit Distanztafel.' },
    { id: '2', title: 'Vorschriftssignale', icon: '⛔', info: 'Rund. Verbote: roter Rand. Gebote: blau mit weissem Symbol. Ende-Signale: schwarz/grau durchgestrichen. Sie gelten grundsätzlich bis zum Ende der nächsten Verzweigung, sofern sie dort nicht wiederholt werden.' },
    { id: '3', title: 'Vortrittssignale', icon: '🔺', info: 'Regeln, wer Vortritt hat (Stop, Kein Vortritt, Hauptstrasse …). Dazu die Signale am Bahnübergang.' },
    { id: '4', title: 'Hinweissignale', icon: '🟦', info: 'Meist rechteckig. Sie geben Hinweise und Verhaltensregeln (z. B. Autobahn, Einbahnstrasse, Parkieren) und dienen der Wegweisung. Grün = Autobahn/Autostrasse, Blau = Hauptstrasse, Weiss = Nebenstrasse.' },
    { id: '5', title: 'Zusatztafeln', icon: '➕', info: 'Ergänzen ein Signal (Distanz, Streckenlänge, Ausnahmen …). Anweisungen auf Zusatztafeln sind verbindlich wie Signale.' },
    { id: '6', title: 'Markierungen', icon: '〰️', info: 'Weiss = Fahrbahnmarkierungen. Gelb = Fussgängerstreifen, Radstreifen, Bus-Streifen, Halte- und Parkverbote. Blau = Blaue Zone.' },
    { id: '7', title: 'Leiteinrichtungen', icon: '🚧', info: 'Verdeutlichen den Strassenverlauf und kennzeichnen Hindernisse, z. B. bei Baustellen.' }
  ];

  const list = window.SIGNDATA || [];
  const byN = {};
  list.forEach(s => { s.g = s.n.split('.')[0]; byN[s.n] = s; });
  // Bilder, die mehrere Nummern zeigen (z. B. Markierungsbeispiele)
  const imgCount = {};
  list.forEach(s => { imgCount[s.img] = (imgCount[s.img] || 0) + 1; });

  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const src = (n) => byN[n] ? 'img/signs/' + byN[n].img : '';

  function img(n, cls) {
    const s = byN[n];
    if (!s) return '';
    return `<img class="ssv ${cls || ''}" src="img/signs/${s.img}" alt="${esc(s.name)} (${s.n})" loading="lazy" decoding="async">`;
  }

  // Signal mit Beschriftung für Lektionen (antippen öffnet die Details)
  function fig(n, caption) {
    const s = byN[n];
    if (!s) return '';
    if (caption && caption.toLowerCase() === s.name.toLowerCase()) caption = '';
    return `<figure class="sig-fig" data-sign="${s.n}">${img(n)}<figcaption><b>${esc(s.name)}</b>${caption ? '<br>' + caption : ''}</figcaption></figure>`;
  }
  function row(items) {
    return `<div class="sig-row">${items.map(x => Array.isArray(x) ? fig(x[0], x[1]) : fig(x)).join('')}</div>`;
  }

  // Lichtsignal-Darstellung für den Lernteil
  function trafficLight(state) {
    const on = { red: state.includes('r'), yellow: state.includes('y'), green: state.includes('g') };
    const c = (cy, col, lit) => `<circle cx="25" cy="${cy}" r="11" fill="${lit ? col : '#3a3a3a'}"/>`;
    return `<svg viewBox="0 0 50 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect x="6" y="4" width="38" height="92" rx="8" fill="#1b1b1b"/>` +
      c(24, '#e53935', on.red) + c(50, '#fbc02d', on.yellow) + c(76, '#43a047', on.green) + '</svg>';
  }

  window.Signs = {
    GROUPS, list, byN, imgCount,
    get: (n) => byN[n],
    src, img, fig, row,
    render: (n) => img(n),
    // Für das Quiz geeignet: mit Erklärung und eigenem, eindeutigem Bild
    quizzable: () => list.filter(s => s.d && imgCount[s.img] === 1),
    trafficLight
  };
})();
