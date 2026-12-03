/* Lerninhalte – Basistheorie Kategorie B (Schweiz).
   Grundlagen: SVG, VRV, SSV, VZV (Stand der Inhalte: 2026). Bei Zweifel gilt immer der aktuelle Gesetzestext. */
window.CATEGORIES = [
  { id: 'ausweis', title: 'Weg zum Führerausweis', icon: '🪪' },
  { id: 'grund', title: 'Grundregeln & Fahrzeugführung', icon: '🧭' },
  { id: 'tempo', title: 'Geschwindigkeit & Anhalteweg', icon: '⏱️' },
  { id: 'vortritt', title: 'Vortritt', icon: '🔀' },
  { id: 'signale', title: 'Signale, Markierungen & Lichtsignale', icon: '🚦' },
  { id: 'ueberholen', title: 'Überholen, Abstand & Fahrstreifen', icon: '↗️' },
  { id: 'parkieren', title: 'Halten & Parkieren', icon: '🅿️' },
  { id: 'autobahn', title: 'Autobahn & Autostrasse', icon: '🛣️' },
  { id: 'alkohol', title: 'Alkohol, Drogen & Fahrfähigkeit', icon: '🍷' },
  { id: 'licht', title: 'Licht, Sicht, Wetter & Winter', icon: '🌨️' },
  { id: 'fahrzeug', title: 'Fahrzeug, Ausrüstung & Sichern', icon: '🚗' },
  { id: 'technik', title: 'Assistenzsysteme & moderne Technik', icon: '📡' },
  { id: 'partner', title: 'Fussgänger, Velo, ÖV & Kinder', icon: '🚲' },
  { id: 'unfall', title: 'Unfall, Panne & Nothilfe', icon: '🚑' },
  { id: 'massnahmen', title: 'Bussen & Administrativmassnahmen', icon: '⚖️' }
];

window.LESSONS = {
  ausweis: `
<h3>Die Schritte zum Führerausweis Kategorie B</h3>
<ol class="steps">
  <li><b>Nothelferkurs</b> (10 Stunden): Der Kursausweis darf beim Gesuch höchstens <b>6 Jahre</b> alt sein.</li>
  <li><b>Sehtest</b> bei einem Optiker oder Arzt und <b>Gesuch</b> um den Lernfahrausweis beim kantonalen Strassenverkehrsamt.</li>
  <li><b>Basistheorieprüfung</b> am Computer: 50 Fragen, 45 Minuten, max. 150 Punkte, bestanden ab <b>135 Punkten</b> (höchstens 15 Fehlerpunkte).</li>
  <li><b>Lernfahrausweis</b> ab <b>17 Jahren</b>. Er ist <b>24 Monate</b> gültig.</li>
  <li><b>Verkehrskundeunterricht (VKU)</b>: 8 Lektionen, muss vor der praktischen Prüfung abgeschlossen sein.</li>
  <li><b>Lernfahrten</b> mit Fahrlehrer/in oder privater Begleitperson. Wer den Lernfahrausweis <b>vor dem 20. Geburtstag</b> erhält, muss ihn mindestens <b>12 Monate</b> besitzen, bevor er/sie zur praktischen Prüfung darf.</li>
  <li><b>Praktische Prüfung</b>. Danach erhältst du den <b>Führerausweis auf Probe</b> (Probezeit <b>3 Jahre</b>).</li>
  <li><b>WAB-Kurs</b> (Weiterausbildung, 1 Tag) innerhalb von <b>12 Monaten</b> nach Erhalt des Führerausweises auf Probe.</li>
</ol>
<h3>Lernfahrten</h3>
<ul>
  <li>Die <b>Begleitperson</b> muss mindestens <b>23 Jahre</b> alt sein und seit mindestens <b>3 Jahren</b> den Führerausweis der entsprechenden Kategorie besitzen (nicht mehr auf Probe).</li>
  <li>Hinten am Fahrzeug muss gut sichtbar das <b>«L»-Schild</b> angebracht sein (blaues L auf weissem Grund).</li>
  <li>Für Lernfahrende und Begleitpersonen gilt das <b>Alkoholverbot</b> (Grenzwert 0,1 ‰).</li>
</ul>
<h3>Probezeit</h3>
<ul>
  <li>Wird der Ausweis in der Probezeit wegen einer Widerhandlung entzogen, wird die <b>Probezeit um 1 Jahr verlängert</b>.</li>
  <li>Bei einer <b>zweiten</b> Widerhandlung mit Entzug <b>verfällt</b> der Führerausweis auf Probe. Ein neuer Lernfahrausweis ist frühestens <b>1 Jahr</b> nach der Widerhandlung und nur mit einem positiven <b>verkehrspsychologischen Gutachten</b> möglich.</li>
  <li>Für Neulenkende gilt ebenfalls das Alkoholverbot (0,1 ‰).</li>
</ul>
<div class="note">💡 Die echten Prüfungsfragen der Behörden sind nicht öffentlich. Diese App trainiert dich mit eigenen Fragen im gleichen Stil: drei Antworten, davon ist <b>eine oder es sind zwei</b> richtig.</div>`,

  grund: `
<h3>Die Grundregel (Art. 26 SVG)</h3>
<p>Jede Person muss sich im Verkehr so verhalten, dass sie andere in der ordnungsgemässen Benützung der Strasse <b>weder behindert noch gefährdet</b>.</p>
<ul>
  <li><b>Vertrauensgrundsatz:</b> Du darfst grundsätzlich darauf vertrauen, dass sich andere korrekt verhalten, <b>ausser</b> es gibt konkrete Anzeichen, dass sie es nicht tun.</li>
  <li>Besondere Vorsicht ist geboten gegenüber <b>Kindern, Gebrechlichen und älteren Menschen</b> und wenn Anzeichen bestehen, dass sich jemand nicht richtig verhalten wird. Bei Kindern gilt der Vertrauensgrundsatz nicht.</li>
</ul>
<h3>Fahrzeug beherrschen (Art. 31 SVG, Art. 3 VRV)</h3>
<ul>
  <li>Du musst das Fahrzeug ständig so beherrschen, dass du deinen Vorsichtspflichten nachkommen kannst.</li>
  <li>Keine Verrichtungen, die das Bedienen des Fahrzeugs erschweren. <b>Telefonieren nur mit Freisprecheinrichtung</b>.</li>
  <li>Nur fahren, wenn du fahrfähig bist (nicht übermüdet, nicht unter Alkohol, Drogen oder fahrfähigkeitsbeeinträchtigenden Medikamenten).</li>
</ul>
<h3>Rechtsfahren und Richtungsänderung</h3>
<ul>
  <li>Grundsätzlich <b>rechts fahren</b>, auf breiten Strassen innerhalb der rechten Fahrbahnhälfte.</li>
  <li>Vor jeder Richtungsänderung (Abbiegen, Fahrstreifenwechsel, Wegfahren vom Strassenrand): <b>Spiegel, Schulterblick (toter Winkel), rechtzeitig blinken</b>.</li>
  <li>Rückwärtsfahren mit besonderer Vorsicht; bei ungenügender Sicht eine Hilfsperson beiziehen. Über längere Strecken nur, wenn Weiterfahren oder Wenden nicht möglich ist.</li>
  <li>Die <b>Hupe</b> (Warnsignal) nur, wenn es die Verkehrssicherheit erfordert.</li>
  <li>Unnötiges Laufenlassen des Motors ist verboten (z.B. beim Warten vor geschlossenen Bahnschranken Motor abstellen).</li>
</ul>
<h3>Sichern der Insassen</h3>
<ul>
  <li><b>Gurtpflicht</b> für alle Insassen auf Sitzen mit Gurten.</li>
  <li>Kinder <b>unter 12 Jahren</b>, die <b>kleiner als 150 cm</b> sind, brauchen eine geeignete, zugelassene Kinderrückhaltevorrichtung (Kindersitz).</li>
  <li>Ein rückwärtsgerichteter Kindersitz auf dem Beifahrersitz ist nur erlaubt, wenn der <b>Beifahrer-Airbag ausgeschaltet</b> ist.</li>
</ul>
<h3>Türe öffnen</h3>
<p>Türen so öffnen, dass niemand gefährdet wird. Tipp: mit der vom Türgriff weiter entfernten Hand öffnen («holländischer Griff»), so drehst du den Oberkörper und siehst nachfolgende Velofahrende.</p>`,

  tempo: `
<h3>Allgemeine Höchstgeschwindigkeiten (Art. 4a VRV)</h3>
<table class="tbl">
  <tr><th>Strasse</th><th>km/h</th><th>gilt ab Signal</th></tr>
  <tr><td>Innerorts (dicht bebautes Gebiet)</td><td><b>50</b></td><td>«50 generell»</td></tr>
  <tr><td>Ausserorts</td><td><b>80</b></td><td>«Ende 50 generell» / «Ende Höchstgeschwindigkeit»</td></tr>
  <tr><td>Autostrassen</td><td><b>100</b></td><td>«Autostrasse»</td></tr>
  <tr><td>Autobahnen</td><td><b>120</b></td><td>«Autobahn»</td></tr>
</table>
${Signs.row([['2.30.1', 'Ab hier 50 km/h im ganzen Ort'], ['2.53.1', 'Ab hier 80 km/h'], ['4.03', '100 km/h'], ['4.01', '120 km/h']])}
<div class="note">💡 Die <b>Ortstafel</b> (blau oder weiss) zeigt nur, wo «innerorts» beginnt. Die 50 km/h beginnen beim Signal <b>«Höchstgeschwindigkeit 50 generell»</b>.</div>
<h3>Signalisierte Geschwindigkeiten</h3>
${Signs.row([['2.30', 'Höchstens 60 km/h'], ['2.53', 'Ende: wieder allgemeine Höchstgeschwindigkeit'], ['2.31', 'Mindestens 30 km/h'], ['2.59.1', 'Zone: max. 30 km/h'], ['2.59.5', 'Begegnungszone: max. 20 km/h']])}
<ul>
  <li>Ein signalisiertes Tempo gilt bis zum Ende-Signal, <b>höchstens aber bis zum Ende der nächsten Verzweigung</b>. Danach wird es wiederholt, sonst gilt wieder die allgemeine Höchstgeschwindigkeit. Ausnahme: «50 generell» gilt im ganzen Ort.</li>
  <li><b>Tempo-30-Zone</b>: höchstens 30 km/h, besonders vorsichtig fahren. In der Regel gilt Rechtsvortritt.</li>
  <li><b>Begegnungszone</b>: höchstens <b>20 km/h</b>. Fussgänger dürfen die ganze Fläche benützen und haben Vortritt.</li>
</ul>
<h3>Besondere Höchstgeschwindigkeiten (Art. 5 VRV)</h3>
<ul>
  <li><b>Personenwagen mit Anhänger</b>: auf Autobahnen und Autostrassen <b>100 km/h</b>, sofern das Gesamtgewicht des Anhängers <b>3,5 t</b> nicht übersteigt. Sonst gelten die allgemeinen Höchstgeschwindigkeiten (ausserorts 80).</li>
  <li><b>Spikesreifen</b>: höchstens <b>80 km/h</b>; auf Autobahnen und Autostrassen verboten; erlaubt vom 1. November bis 30. April.</li>
  <li><b>Abschleppen</b>: höchstens <b>40 km/h</b>.</li>
  <li>Diese Grenzen gelten auch dort, wo ein höheres Tempo signalisiert ist.</li>
</ul>
<h3>Geschwindigkeit anpassen (Art. 32 SVG, Art. 4 VRV)</h3>
<p>Die Höchstgeschwindigkeit gilt nur bei <b>günstigen</b> Verhältnissen. Passe dein Tempo an Sicht, Strasse, Verkehr, Wetter, Fahrzeug und Ladung an.</p>
<ul>
  <li>Du musst immer <b>innerhalb der überblickbaren Strecke</b> anhalten können.</li>
  <li>Wo das Kreuzen schwierig ist: innerhalb der <b>halben</b> überblickbaren Strecke anhalten können.</li>
  <li>Wo Kinder, ältere Menschen oder unklare Situationen sind: Tempo reduzieren und bremsbereit sein.</li>
</ul>
<h3>Anhalteweg</h3>
${dgm('anhalteweg', 'Anhalteweg = Reaktionsweg + Bremsweg. Bei doppeltem Tempo wird der Bremsweg <b>viermal</b> so lang.')}
<table class="tbl">
  <tr><th>Grösse</th><th>Faustregel</th><th>Beispiel 50 km/h</th></tr>
  <tr><td>Reaktionsweg (1 s)</td><td>(km/h ÷ 10) × 3</td><td>15 m</td></tr>
  <tr><td>Bremsweg normal</td><td>(km/h ÷ 10)²</td><td>25 m</td></tr>
  <tr><td>Bremsweg Gefahrenbremsung</td><td>(km/h ÷ 10)² ÷ 2</td><td>12,5 m</td></tr>
  <tr><td><b>Anhalteweg</b></td><td>Reaktionsweg + Bremsweg</td><td><b>40 m</b> (normal)</td></tr>
</table>
<ul>
  <li>Nässe, Schnee, Eis, Laub, abgefahrene Reifen und Beladung verlängern den Bremsweg.</li>
  <li>Müdigkeit, Ablenkung, Alkohol, Drogen und Medikamente verlängern die Reaktionszeit und damit den Reaktionsweg.</li>
</ul>
<p>➡️ Probiere den <a href="#/rechner">Anhalteweg-Rechner</a> aus.</p>`,

  vortritt: `
<h3>Rangordnung</h3>
<ol>
  <li><b>Weisungen der Polizei</b> gehen allen anderen Regeln vor, auch Lichtsignalen.</li>
  <li><b>Lichtsignale</b> gehen Vortrittssignalen, Markierungen und allgemeinen Regeln vor.</li>
  <li><b>Signale und Markierungen</b></li>
  <li><b>Allgemeine Verkehrsregeln</b> (z. B. Rechtsvortritt)</li>
</ol>
<h3>Rechtsvortritt (Art. 36 SVG)</h3>
<p>An Verzweigungen ohne Signale hat das Fahrzeug <b>von rechts</b> Vortritt. Wer Vortritt hat, muss trotzdem vorsichtig fahren.</p>
${dgm('rechtsvortritt', 'Das rote Auto kommt (aus Sicht von Blau) von rechts: <b>Rot fährt zuerst</b>, Blau wartet.')}
${Signs.row([['3.06', 'kündigt eine Verzweigung mit Rechtsvortritt an'], ['3.05', 'du hast an der nächsten Verzweigung Vortritt']])}
<h3>Vortrittssignale</h3>
${Signs.row([['3.01', 'immer anhalten'], ['3.02', 'Vortritt gewähren'], ['3.03', 'du hast Vortritt'], ['3.04', 'danach wieder Rechtsvortritt']])}
<ul>
  <li><b>Stop</b>: An der Haltelinie <b>immer anhalten</b>, auch wenn niemand kommt, dann Vortritt gewähren.</li>
  <li><b>Kein Vortritt</b>: Vortritt gewähren, anhalten nur wenn nötig (an der Wartelinie = Reihe von weissen Dreiecken).</li>
  <li><b>Hauptstrasse</b>: Auf den folgenden Verzweigungen ist der Rechtsvortritt aufgehoben, du hast Vortritt.</li>
  <li><b>Ende der Hauptstrasse</b>: An den folgenden Verzweigungen gilt wieder der <b>Rechtsvortritt</b>.</li>
  <li>Münden zwei Strassen mit «Stop» oder «Kein Vortritt» am gleichen Ort ein, gilt <b>unter ihnen</b> der Rechtsvortritt.</li>
</ul>
${dgm('hauptstrasse', 'Rot auf der Hauptstrasse fährt zuerst. Blau («Kein Vortritt») wartet an der Wartelinie.')}
${Signs.row([['5.09', 'Richtung der Hauptstrasse: Der breite Strich ist die Hauptstrasse'], ['6.16.2', 'Führungslinie zeigt den Verlauf der Hauptstrasse']])}
<p>Ändert die Hauptstrasse die Richtung, muss wer sie in eine Nebenstrasse verlässt nur dem <b>Gegenverkehr</b> auf der Hauptstrasse den Vortritt lassen.</p>
<h3>Linksabbiegen</h3>
${dgm('linksabbiegen', 'Wer links abbiegt, lässt dem <b>Gegenverkehr</b> den Vortritt (auch bei Grün).')}
<h3>Kreisverkehr (Art. 41b VRV)</h3>
${dgm('kreisel', 'Vor der Einfahrt Tempo mässigen und den Fahrzeugen <b>im Kreis (von links)</b> den Vortritt lassen. Bei der Einfahrt nicht blinken, beim <b>Verlassen rechts blinken</b>.')}
<h3>Verengung</h3>
${Signs.row([['3.09', 'Du musst warten (roter Pfeil)'], ['3.10', 'Du hast Vortritt (weisser Pfeil)']])}
<h3>Weitere wichtige Fälle</h3>
<ul>
  <li><b>Schienenfahrzeuge</b> (Zug, Tram) haben grundsätzlich Vortritt.</li>
  <li><b>Linienbusse innerorts</b>: Will ein Bus von einer gekennzeichneten Haltestelle wegfahren, musst du verlangsamen und nötigenfalls anhalten.</li>
  <li><b>Fussgänger am Fussgängerstreifen</b> (ohne Lichtsignal oder Polizei): Vortritt, wenn sie auf dem Streifen sind oder davor warten und ersichtlich queren wollen. Gegenüber Strassenbahnen haben sie keinen Vortritt.</li>
  <li>Wer aus <b>Garagen, Parkplätzen, Hofausfahrten, Feldwegen, Radwegen, Tankstellen</b> o. ä. oder über ein Trottoir auf die Strasse fährt, muss allen Benützern dieser Strasse den Vortritt gewähren.</li>
  <li><b>Blaulicht und Wechselklanghorn</b>: sofort freie Bahn verschaffen, nötigenfalls anhalten.</li>
  <li><b>Kreuzen auf schmalen Strassen</b>: Anhängerzüge vor anderen Fahrzeugen, schwere vor leichten Motorfahrzeugen, Busse vor Lastwagen. Bei gleichartigen Fahrzeugen fährt zurück, wer näher bei einer Ausweichstelle ist.</li>
  <li><b>Bergstrassen</b>: Können gleichartige Fahrzeuge nicht kreuzen, muss das <b>abwärts</b> fahrende zurückfahren, ausser das andere ist nahe bei einer Ausweichstelle.</li>
  <li><b>Bergpoststrasse</b> ${Signs.img('4.05', 'inline')}: Bei schwierigem Kreuzen und Überholen die Zeichen und Weisungen der Postauto-/Linienbuschauffeure befolgen.</li>
</ul>`,

  signale: `
<h3>Signalgruppen erkennen</h3>
${Signs.row([['1.30', 'Gefahrensignal: Dreieck, roter Rand'], ['2.01', 'Verbot: rund, roter Rand'], ['2.36', 'Gebot: rund, blau'], ['2.53', 'Ende-Signal: durchgestrichen'], ['4.08', 'Hinweissignal: meist rechteckig, blau']])}
<ul>
  <li><b>Gefahrensignale</b> stehen ausserorts <b>150–250 m</b> vor der Gefahr, innerorts kurz davor. Sonst steht die Entfernung auf einer Distanztafel.</li>
  <li><b>Vorschriftssignale</b> gelten ab dem Signal bis zum Ende der nächsten Verzweigung, wenn sie dort nicht wiederholt werden.</li>
  <li><b>Zusatztafeln</b> sind verbindlich wie das Signal selbst.</li>
</ul>
${Signs.row([['5.01', 'Distanz bis zur Gefahr bzw. Vorschrift'], ['5.03', 'Länge der Strecke'], ['5.04', 'Wiederholung']])}
<h3>Wegweiser: Farben</h3>
${Signs.row([['4.31', 'Grün: zur Autobahn/Autostrasse'], ['4.32', 'Blau: Hauptstrasse'], ['4.33', 'Weiss: Nebenstrasse'], ['4.34', 'Gelb: Umleitung']])}
<p>➡️ Alle <b>${Signs.list.length}</b> offiziellen Signale und Markierungen findest du in der <a href="#/signale">Signal-Übersicht</a>.</p>
<h3>Lichtsignale (Art. 68 SSV)</h3>
<div class="lights">
  <figure>${Signs.trafficLight('g')}<figcaption><b>Grün</b>: Fahrt frei. Abbiegende lassen dem Gegenverkehr und den Fussgängern auf der Querstrasse den Vortritt.</figcaption></figure>
  <figure>${Signs.trafficLight('y')}<figcaption><b>Gelb</b> (nach Grün): Halt, wenn du noch vor der Verzweigung anhalten kannst.</figcaption></figure>
  <figure>${Signs.trafficLight('r')}<figcaption><b>Rot</b>: Halt.</figcaption></figure>
  <figure>${Signs.trafficLight('ry')}<figcaption><b>Rot + Gelb</b>: Bereit machen, aber Grün abwarten.</figcaption></figure>
</div>
<ul>
  <li><b>Grüner Pfeil</b>: Fahrt in Pfeilrichtung frei. Blinkt daneben ein <b>gelbes Licht</b>, musst du dem Gegenverkehr und den Fussgängern den Vortritt lassen.</li>
  <li><b>Gelbes Blinklicht</b>: mahnt zu besonderer Vorsicht.</li>
  <li><b>Rotes Blinklicht</b> gibt es nur bei <b>Bahnübergängen</b>: Halt.</li>
  <li>Lichtsignale gehen den Vortrittssignalen und den allgemeinen Vortrittsregeln vor. Fällt die Anlage aus, gelten wieder die Signale.</li>
  <li>Velofahrende dürfen bei Rot nur rechts abbiegen, wo die Tafel ${Signs.img('5.18', 'inline')} es erlaubt.</li>
</ul>
<h3>Bahnübergang</h3>
${Signs.row([['1.15', 'Vorsignal: mit Schranken'], ['1.16', 'Vorsignal: ohne Schranken'], ['3.20', 'Rotes Blinklicht = Halt'], ['3.22', 'Andreaskreuz']])}
<ul>
  <li>Geschlossene oder sich schliessende Schranken, rotes Blinklicht, rotes Licht und akustische Signale bedeuten <b>Halt</b>.</li>
  <li>Bei Andreaskreuzen <b>ohne</b> Blinklicht musst du dich selbst vergewissern, dass kein Zug naht.</li>
  <li>Auf Bahnübergängen ohne Schranken nicht überholen (Fussgänger und Velos bei guter Übersicht ausgenommen). Näher als 20 m beim Bahnübergang nicht parkieren.</li>
</ul>
<h3>Längsmarkierungen (Art. 73 SSV)</h3>
${Signs.row([['6.01', 'nie überfahren'], ['6.02', 'oben: doppelte Sicherheitslinie, unten: Leitlinie'], ['6.04', 'nur von der Seite der Leitlinie her überfahren'], ['6.05', 'kündigt eine Sicherheitslinie an']])}
<ul>
  <li><b>Sicherheitslinie</b> (weiss, ununterbrochen) und doppelte Sicherheitslinie: weder überfahren noch überqueren.</li>
  <li><b>Leitlinie</b> (kurze Striche, lange Lücken): darf mit Vorsicht überfahren werden.</li>
  <li><b>Vorwarnlinie</b> (lange Striche, kurze Lücken): Achtung, gleich beginnt eine Sicherheitslinie.</li>
  <li><b>Doppellinie</b>: Wer auf der Seite der Sicherheitslinie fährt, darf nicht hinüber.</li>
</ul>
<h3>Quermarkierungen und Flächen</h3>
${Signs.row([['6.10', 'Haltelinie (6.10), «STOP» (6.11), Längslinie (6.12)'], ['6.13', 'Wartelinie (6.13) mit Vorankündigung (6.14)'], ['6.20', 'Sperrfläche: nicht befahren'], ['6.06', 'Einspurpfeile: nur in Pfeilrichtung'], ['6.07', 'Abweispfeile: Streifen endet']])}
<h3>Gelbe Markierungen</h3>
${Signs.row([['6.17', 'Fussgängerstreifen (6.17) mit Halteverbotslinie (6.18)'], ['6.09', 'für Velos'], ['6.08', 'nur Linienbusse'], ['6.21', 'Bus-Haltestelle'], ['6.22', 'Parkieren verboten'], ['6.23', 'Parkieren verboten'], ['6.25', 'Halten verboten']])}
<ul>
  <li><b>Gelbe ununterbrochene Linie</b> am Fahrbahnrand: <b>Halten verboten</b>.</li>
  <li><b>Gelbe Linie mit Kreuzen</b> oder gelbes Feld mit Diagonalkreuz: <b>Parkieren verboten</b> (kurzes Halten erlaubt).</li>
  <li><b>Gelbe Zickzacklinie</b>: Bus-Haltestelle, Halten nur zum Ein- und Aussteigenlassen, ohne den Bus zu behindern.</li>
  <li><b>Radstreifen</b>: mit ununterbrochener Linie nicht befahren; mit unterbrochener Linie nur, wenn der Veloverkehr nicht behindert wird.</li>
  <li><b>Parkfelder</b>: weiss = Parkieren erlaubt (Signale beachten), blau = Blaue Zone, gelb = für bestimmte Berechtigte reserviert.</li>
</ul>`,

  ueberholen: `
<h3>Überholen (Art. 35 SVG, Art. 10–11 VRV)</h3>
<ul>
  <li>Grundsätzlich <b>links</b> überholen, nur wenn genügend Raum und Sicht vorhanden sind und niemand gefährdet oder behindert wird.</li>
  <li>Vorsichtig ausschwenken (Spiegel, Schulterblick, blinken). Nachfolgende Fahrzeuge nicht behindern.</li>
  <li><b>Nicht überholen</b>: vor Kuppen und in unübersichtlichen Kurven, wo eine Sicherheitslinie oder ein Signal es verbietet, wenn vor dem Fahrzeug ein Hindernis ist (z. B. Fussgänger auf dem Streifen), auf Bahnübergängen ohne Schranken, bei unübersichtlichen Verzweigungen (ausser du hast Vortritt) und kein Fahrzeug, das selbst gerade überholt.</li>
  <li>Fahrzeuge, die zum <b>Linksabbiegen eingespurt</b> haben, werden <b>rechts</b> überholt.</li>
  <li><b>Strassenbahnen</b> werden grundsätzlich rechts überholt.</li>
  <li>Wer überholt wird, darf seine Geschwindigkeit <b>nicht erhöhen</b>.</li>
  <li>Nach dem Überholen wieder einbiegen, sobald der Überholte nicht mehr gefährdet ist.</li>
</ul>
<h3>Überholverbote</h3>
${Signs.row([['2.44', 'Mehrspurige Motorfahrzeuge nicht überholen'], ['2.45', 'gilt nur für Lastwagen'], ['2.55', 'Ende des Überholverbots'], ['6.01', 'Sicherheitslinie']])}
<p>Beim Signal «Überholen verboten» darfst du Fahrräder, Motorräder und Motorfahrzeuge, die <b>nicht schneller als 30 km/h</b> fahren können (z. B. Traktoren), überholen, wenn es gefahrlos möglich ist.</p>
<h3>Rechtsvorbeifahren (Art. 8 und 36 VRV)</h3>
${dgm('rechtsvorbeifahren', 'Im Kolonnenverkehr darfst du rechts <b>vorbeifahren</b>. Rechts <b>überholen</b> durch Ausschwenken und Wiedereinbiegen ist verboten.')}
<ul>
  <li>Erlaubt beim Fahren in parallelen Kolonnen sowie <b>innerorts</b> auf Strassen mit mehreren Fahrstreifen in der gleichen Richtung (nicht an Fahrzeugen, die für Fussgänger anhalten).</li>
  <li>Auf Autobahnen und Autostrassen bei <b>Kolonnenverkehr</b> auf dem linken oder mittleren Fahrstreifen, auf Einspurstrecken mit verschiedenen Zielen und auf Beschleunigungs- und Verzögerungsstreifen.</li>
</ul>
<h3>Reissverschluss (Art. 8 Abs. 5 VRV)</h3>
${dgm('reissverschluss', 'Endet ein Fahrstreifen, lässt du die Fahrzeuge <b>unmittelbar vor der Verengung abwechselnd</b> einfügen.')}
<h3>Abstand</h3>
${dgm('abstand', 'Merke dir einen festen Punkt. Erst nach «einundzwanzig, zweiundzwanzig» solltest du ihn erreichen.')}
<ul>
  <li>Der Abstand muss so gross sein, dass du auch bei plötzlichem Bremsen des Vordermanns rechtzeitig anhalten kannst. Faustregel: mindestens <b>2 Sekunden</b>; bei Nässe, Glätte oder schlechter Sicht deutlich mehr.</li>
  <li>Brüskes Bremsen ist nur im Notfall erlaubt oder wenn niemand folgt.</li>
  <li>Bei stockendem Verkehr nicht auf Fussgängerstreifen und nicht auf der Querfahrbahn von Verzweigungen anhalten.</li>
</ul>
<h3>Fahrstreifen und Einspuren</h3>
<ul>
  <li>Auf Strassen mit mehreren Fahrstreifen in der gleichen Richtung den <b>äussersten rechten</b> benützen (ausser beim Überholen, Einspuren, in parallelen Kolonnen und innerorts).</li>
  <li>Zum Linksabbiegen frühzeitig gegen die Strassenmitte einspuren (in Einbahnstrassen an den linken Rand), zum Rechtsabbiegen an den rechten Rand.</li>
  <li>Einspurpfeile auf der Fahrbahn sind verbindlich: ${Signs.img('6.06', 'inline wide')}</li>
</ul>`,

  parkieren: `
<h3>Begriffe (Art. 19 VRV)</h3>
<ul>
  <li><b>Halten</b>: freiwilliges Anhalten zum Ein- oder Aussteigenlassen von Personen oder zum Güterumschlag.</li>
  <li><b>Parkieren</b>: Abstellen des Fahrzeugs, das nicht bloss dem Ein-/Aussteigenlassen oder dem Güterumschlag dient.</li>
  <li><b>Verkehrsbedingtes Anhalten</b> (Rotlicht, Stau) ist weder Halten noch Parkieren.</li>
</ul>
${Signs.row([['2.49', 'Kein freiwilliges Halten'], ['2.50', 'Kein Parkieren, kurzes Halten erlaubt'], ['6.25', 'Gelb, ununterbrochen: Halten verboten'], ['6.22', 'Gelb mit Kreuzen: Parkieren verboten']])}
<h3>Halten verboten (Art. 18 VRV)</h3>
${dgm('halten', '* Wo keine Halteverbotslinie markiert ist. Vor Fussgängerstreifen ist meist eine mind. 10 m lange gelbe Halteverbotslinie markiert.')}
<ul>
  <li>an <b>unübersichtlichen Stellen</b> (Kurven, Kuppen), in Engpässen und neben Hindernissen;</li>
  <li>neben Sicherheitslinien, ununterbrochenen Längslinien und Doppellinien, wenn keine <b>3 m</b> breite Durchfahrt frei bleibt;</li>
  <li>auf <b>Verzweigungen</b> sowie <b>näher als 5 m</b> vor und nach der Querfahrbahn;</li>
  <li>auf und neben <b>Fussgängerstreifen</b> und, wo keine Halteverbotslinie ist, <b>näher als 5 m davor</b> (auch auf dem Trottoir);</li>
  <li>auf <b>Bahnübergängen</b> und in <b>Unterführungen</b>; vor Signalen, die verdeckt würden;</li>
  <li>auf Strassenbahngeleisen und näher als 1,50 m daneben; in Tunneln (ausser im Notfall); auf Autobahnen und Autostrassen (ausser Nothalt).</li>
  <li><b>10 m vor und nach Haltestellentafeln</b> des öffentlichen Verkehrs und vor Feuerwehrlokalen: nur zum Ein- und Aussteigenlassen.</li>
</ul>
<h3>Parkieren verboten (Art. 19 VRV)</h3>
<ul>
  <li>überall, wo das <b>Halten verboten</b> ist;</li>
  <li>auf <b>Hauptstrassen ausserorts</b>;</li>
  <li>auf Hauptstrassen innerorts, wenn zwei Motorwagen nicht mehr kreuzen könnten;</li>
  <li>auf <b>Radstreifen</b> und auf der Fahrbahn neben Radstreifen;</li>
  <li>näher als <b>20 m bei Bahnübergängen</b>;</li>
  <li>auf <b>Brücken</b>;</li>
  <li>vor Zufahrten zu fremden Gebäuden oder Grundstücken;</li>
  <li>auf dem <b>Trottoir</b>, ausser Signale oder Markierungen erlauben es. Halten zum Ein-/Aussteigenlassen oder Güterumschlag ist dort erlaubt, wenn für Fussgänger mind. <b>1,50 m</b> frei bleiben.</li>
</ul>
<h3>Richtig abstellen</h3>
<ul>
  <li>Nach Möglichkeit ausserhalb der Strasse, sonst am <b>rechten Fahrbahnrand</b> und parallel dazu. Links nur in Einbahnstrassen, bei Tramgeleisen rechts, bei Verboten rechts oder in schmalen Strassen mit schwachem Verkehr.</li>
  <li>Platzsparend parkieren, ohne die Wegfahrt anderer zu behindern. Wo Parkfelder markiert sind, nur innerhalb der Felder.</li>
  <li>Motor abstellen, Handbremse anziehen; im Gefälle zusätzlich Gang einlegen und Räder gegen den Randstein einschlagen.</li>
</ul>
<h3>Parkplatz-Signale</h3>
${Signs.row([['4.17', 'Zusatztafeln beachten'], ['4.18', 'ohne Zeitangabe: Blaue Zone'], ['4.20', 'Parkuhr'], ['6.24', 'Beginn/Ende Blaue Zone']])}
<h3>Blaue Zone (Art. 48a und Anhang 3 SSV)</h3>
<ul>
  <li>An <b>Werktagen</b> (Montag–Samstag) von <b>08.00 bis 19.00 Uhr</b> mit <b>Parkscheibe</b>, in der Regel <b>1 Stunde</b>. An Sonn- und Feiertagen nur, wenn es signalisiert ist.</li>
  <li>Den Pfeil auf den <b>nächsten Strich nach der Ankunftszeit</b> einstellen (Striche alle halbe Stunde). Bis zur Wegfahrt nicht verstellen.</li>
  <li>Parkscheibe gut sichtbar hinter der Frontscheibe.</li>
</ul>
<table class="tbl">
  <tr><th>Ankunft</th><th>Scheibe einstellen</th><th>Wegfahren bis</th></tr>
  <tr><td>08.00–08.29</td><td>08.30</td><td>09.30</td></tr>
  <tr><td>08.30–08.59</td><td>09.00</td><td>10.00</td></tr>
  <tr><td>… usw. …</td><td></td><td></td></tr>
  <tr><td>11.00–11.29</td><td>11.30</td><td>12.30</td></tr>
  <tr><td><b>11.30–13.29</b> (Mittag)</td><td>nächster Strich</td><td><b>14.30</b></td></tr>
  <tr><td>13.30–13.59</td><td>14.00</td><td>15.00</td></tr>
  <tr><td>17.30–17.59</td><td>18.00</td><td>19.00</td></tr>
  <tr><td><b>18.00–07.59</b> (Abend/Nacht)</td><td>nächster Strich</td><td><b>09.00</b></td></tr>
</table>
<p class="small">Zwischen 19.00 und 07.59 Uhr braucht es keine Parkscheibe, wenn du vor 08.00 Uhr wieder wegfährst. Zusatztafeln (z. B. andere Parkdauer) gehen vor.</p>`,

  autobahn: `
${Signs.row([['4.01', 'Beginn der Autobahn: 120 km/h'], ['4.03', 'Beginn der Autostrasse: 100 km/h'], ['4.02', 'Ende der Autobahn']])}
<h3>Grundsätze</h3>
<ul>
  <li>Nur für Motorfahrzeuge, die mindestens <b>80 km/h</b> fahren können und dürfen.</li>
  <li><b>Vignette</b> (CHF 40, Klebe- oder E-Vignette) für die Nationalstrassen. Gültig vom <b>1. Dezember des Vorjahres bis 31. Januar des Folgejahres</b>.</li>
  <li>Höchstgeschwindigkeit <b>120 km/h</b> (Autostrasse <b>100 km/h</b>), sofern nicht anders signalisiert.</li>
  <li>Grundsätzlich den <b>rechten Fahrstreifen</b> benützen, die linken zum Überholen. Bei mindestens 3 Fahrstreifen darf der äusserste linke nur von Fahrzeugen benützt werden, die schneller als <b>100 km/h</b> fahren dürfen (also z. B. nicht mit Anhänger).</li>
  <li><b>Verboten</b>: Wenden, Rückwärtsfahren, Überqueren des Mittelstreifens, Halten ausser auf Parkplätzen und für Nothalte, Benützen des Pannenstreifens ausser für Nothalte oder wenn er freigegeben ist ${Signs.img('4.77.2', 'inline')}.</li>
  <li>Ausfahrt verpasst? <b>Bis zur nächsten Ausfahrt weiterfahren.</b></li>
</ul>
<h3>Ein- und Ausfahren</h3>
<ul>
  <li>Der Verkehr auf der Autobahn hat <b>Vortritt</b>. Auf dem Beschleunigungsstreifen Tempo aufnehmen und dich einfügen. Bei stockendem Verkehr gilt das Reissverschlussprinzip.</li>
  <li>Zum Ausfahren frühzeitig auf den Verzögerungsstreifen wechseln und erst dort abbremsen.</li>
</ul>
${Signs.row([['4.61', 'Vorwegweiser Ausfahrt'], ['4.63', 'Ausfahrt'], ['4.72', 'Kilometertafel'], ['4.70', 'Notrufsäule']])}
<h3>Rettungsgasse (Art. 36 Abs. 7 VRV)</h3>
${dgm('rettungsgasse', 'Die Gasse liegt immer zwischen dem <b>äussersten linken</b> und dem <b>rechts daneben</b> liegenden Fahrstreifen. Der Pannenstreifen ist <b>nicht</b> die Rettungsgasse.')}
<p>Auf Autobahnen und Autostrassen mit mindestens zwei Fahrstreifen pro Richtung musst du die Rettungsgasse bilden, sobald der Verkehr nur noch im <b>Schritttempo</b> fährt oder <b>stillsteht</b>, auch wenn noch kein Einsatzfahrzeug zu sehen ist.</p>
<h3>Lichtsignale über den Fahrstreifen</h3>
${Signs.row([['2.65', 'Grüner Pfeil: offen. Gelber Blinkpfeil: wechseln. Rotes Kreuz: gesperrt']])}
<h3>Panne auf der Autobahn</h3>
<ol>
  <li>Wenn möglich auf den Pannenstreifen oder einen Abstellplatz ${Signs.img('4.16', 'inline')} fahren, <b>Warnblinklicht</b> einschalten.</li>
  <li>Warnweste anziehen (empfohlen), alle Personen <b>hinter die Leitplanke</b> bringen. Die Fahrbahn nicht betreten.</li>
  <li><b>Pannensignal</b> mindestens <b>100 m</b> hinter dem Fahrzeug aufstellen, auf dem Pannenstreifen an dessen rechtem Rand.</li>
  <li>Hilfe über eine Notrufsäule oder per Telefon anfordern.</li>
</ol>
<h3>Tunnel</h3>
${Signs.row([['4.07', 'Abblendlicht, nicht wenden'], ['4.94', 'Weg zum nächsten Notausgang']])}
<p>In Tunneln sind Rückwärtsfahren und Wenden verboten, Fahrzeuge müssen immer beleuchtet sein, und Halten ist nur im Notfall erlaubt (dann Motor sofort abstellen).</p>
<h3>Falschfahrer-Meldung im Radio</h3>
<p>Rechts fahren, nicht überholen, Tempo reduzieren, Abstand vergrössern.</p>`,

  alkohol: `
<h3>Alkohol-Grenzwerte</h3>
<table class="tbl">
  <tr><th>Wert</th><th>Bedeutung</th></tr>
  <tr><td><b>0,5 ‰</b> (Atem 0,25 mg/l)</td><td>Fahrunfähigkeit (angetrunken)</td></tr>
  <tr><td><b>0,8 ‰</b> (Atem 0,4 mg/l)</td><td>qualifizierte Konzentration: schwere Widerhandlung</td></tr>
</table>
<p><b>Alkoholverbot (0,1 ‰)</b> gilt unter anderem für: Inhaber/innen eines <b>Lernfahrausweises</b>, Neulenkende mit <b>Führerausweis auf Probe</b>, <b>Begleitpersonen</b> bei Lernfahrten, Fahrlehrer/innen und Berufschauffeure.</p>
<ul>
  <li>Alkohol wird nur über die <b>Zeit</b> abgebaut (grob 0,1 ‰ pro Stunde). Kaffee, Duschen oder frische Luft helfen nicht.</li>
  <li><b>Restalkohol</b>: Am Morgen nach dem Ausgang kann noch Alkohol im Blut sein.</li>
  <li>Alkohol verlängert die Reaktionszeit, verschlechtert das Sehen (Tunnelblick, Blendung) und erhöht die Risikobereitschaft.</li>
</ul>
<h3>Drogen und Medikamente</h3>
<ul>
  <li>Für Cannabis (THC), Kokain, Heroin, Morphin, Amphetamine u.a. gilt <b>Nulltoleranz</b>: Ab dem Nachweis gilt man als fahrunfähig.</li>
  <li>Medikamente können die Fahrfähigkeit beeinträchtigen: Packungsbeilage lesen, im Zweifel Arzt oder Apotheke fragen.</li>
</ul>
<h3>Müdigkeit und Ablenkung</h3>
<ul>
  <li>Bei Müdigkeit hilft nur eine <b>Pause</b> (z.B. Kurzschlaf). Musik oder ein offenes Fenster helfen nur kurz.</li>
  <li>Sekundenschlaf: Bei 80 km/h fährst du in einer Sekunde rund 22 m «blind».</li>
</ul>`,

  licht: `
<h3>Beleuchtung (Art. 30–31 VRV)</h3>
<ul>
  <li>Auch am Tag <b>immer mit Licht</b> fahren: Tagfahrlicht oder Abblendlicht.</li>
  <li>Von der Abenddämmerung bis zur Tageshelle, bei schlechter Sicht und in <b>Tunnels</b>: <b>Abblendlicht</b> (Tagfahrlicht genügt nicht, weil die Rücklichter fehlen können).</li>
  <li><b>Fernlicht</b> bei Bedarf, innerorts möglichst nicht. Rechtzeitig abblenden vor dem Kreuzen, beim Hintereinanderfahren und beim Rückwärtsfahren.</li>
  <li><b>Nebellichter und Nebelschlusslicht</b> nur, wenn die Sicht wegen <b>Nebel, Schneetreiben oder starkem Regen erheblich eingeschränkt</b> ist. Sonst blendet das Nebelschlusslicht die Nachfolgenden.</li>
  <li>Wirst du geblendet: Blick an den rechten Fahrbahnrand, Tempo reduzieren.</li>
  <li>Ausserorts abgestellte Fahrzeuge: nachts mit Stand- oder Parklicht (auf der Verkehrsseite). Innerorts genügen die Rückstrahler.</li>
</ul>
${Signs.row([['4.07', 'Tunnel: Abblendlicht'], ['1.05', 'Schleudergefahr'], ['5.13', 'Zusatztafel: vereiste Fahrbahn'], ['1.24', 'Wildwechsel']])}
<h3>Wetter und Fahrbahn</h3>
<ul>
  <li><b>Aquaplaning</b>: Gas wegnehmen, auskuppeln, Lenkrad ruhig halten, nicht bremsen.</li>
  <li><b>Glatteis</b> zuerst auf Brücken, in Waldschneisen und an schattigen Stellen.</li>
  <li>Bei Nässe, Schnee und Laub: grösserer Abstand, sanft bremsen und lenken.</li>
</ul>
<h3>Winter</h3>
${Signs.row([['2.48', 'Schneeketten obligatorisch'], ['2.57', 'Ende des Obligatoriums'], ['4.75', 'Strassenzustand (z. B. Pass)']])}
<ul>
  <li>In der Schweiz gibt es <b>keine generelle Winterreifenpflicht</b>. Das Fahrzeug muss aber den Verhältnissen entsprechend ausgerüstet sein. Wer mit ungeeigneten Reifen den Verkehr behindert oder einen Unfall verursacht, riskiert eine Busse bzw. eine Mitschuld.</li>
  <li><b>Mindestprofiltiefe: 1,6 mm</b> (für Winterreifen werden mindestens 4 mm empfohlen).</li>
  <li><b>Schneeketten</b> sind obligatorisch, wo das Signal sie vorschreibt: an mindestens zwei Antriebsrädern derselben Achse.</li>
  <li>Vor der Fahrt <b>alle Scheiben</b>, Lichter und das <b>Dach</b> von Schnee und Eis befreien. Ein «Guckloch» genügt nicht.</li>
</ul>
<h3>Wild</h3>
<ul>
  <li>Bei Wildwechsel-Signal Tempo reduzieren, besonders in der Dämmerung. Steht Wild auf der Strasse: abblenden, hupen, bremsen. Keine riskanten Ausweichmanöver.</li>
  <li>Ein <b>Wildunfall</b> muss immer sofort der Polizei gemeldet werden, auch wenn das Tier weggelaufen ist.</li>
</ul>`,

  fahrzeug: `
<h3>Mitführen</h3>
<ul>
  <li><b>Führerausweis</b> und <b>Fahrzeugausweis</b> müssen auf jeder Fahrt mitgeführt werden.</li>
  <li><b>Pannensignal</b> (Warndreieck): obligatorisch, griffbereit.</li>
  <li><b>Warnweste</b>: in der Schweiz nicht obligatorisch, aber empfohlen.</li>
</ul>
<h3>Betriebssicherheit</h3>
<ul>
  <li>Das Fahrzeug muss <b>betriebssicher</b> sein: Bremsen, Lenkung, Licht, Reifen, Scheibenwischer.</li>
  <li><b>Reifen</b>: Mindestprofil 1,6 mm, Reifendruck regelmässig in kaltem Zustand prüfen.</li>
  <li>Leuchtet während der Fahrt eine <b>rote Warnleuchte</b> (z.B. Öldruck, Bremse): sobald es sicher möglich ist anhalten und die Ursache abklären.</li>
  <li>Vor der Fahrt: Sitz, <b>Kopfstütze</b> (Oberkante etwa auf Scheitelhöhe), Spiegel einstellen, Gurt anlegen.</li>
</ul>
<h3>Ladung</h3>
<ul>
  <li>Ladung so sichern, dass niemand gefährdet wird und <b>nichts herunterfallen</b> kann, auch bei einer Vollbremsung.</li>
  <li>Schwere Ladung verlängert den Bremsweg und verändert das Fahrverhalten (evtl. Reifendruck anpassen).</li>
</ul>`,

  technik: `
<p>Moderne Autos helfen beim Fahren. Doch <b>verantwortlich bist immer du</b>. Wer sich blind auf die Technik verlässt, fährt unsicherer statt sicherer.</p>
<h3>Grundregeln (Art. 3 VRV)</h3>
<ul>
  <li>Deine <b>Aufmerksamkeit</b> gehört der Strasse und dem Verkehr. Informations- und Kommunikationssysteme (Navi, Bildschirm, Handy) dürfen sie nicht beeinträchtigen.</li>
  <li>Du darfst die <b>Lenkvorrichtung nicht loslassen</b>, auch nicht mit Spurhalteassistent oder Abstandstempomat.</li>
  <li>Ausnahmen gibt es nur für den <b>Einparkassistenten</b> und den genehmigten <b>Autobahnpiloten</b> (siehe unten).</li>
</ul>
${dgm('sensoren', 'Radar, Kameras und Ultraschall erfassen nur einen Teil der Umgebung. Bei Schnee, Eis, Schmutz, starkem Regen oder Gegenlicht können Systeme ausfallen. Sensoren und Kamerafenster sauber halten.')}
<h3>Bremsen und Stabilität</h3>
${dgm('abs', 'Bei einer Vollbremsung mit ABS: Bremspedal kräftig durchtreten und gedrückt halten, auch wenn es vibriert. Gleichzeitig um das Hindernis lenken.')}
<ul>
  <li><b>ABS</b> (Antiblockiersystem) verhindert das Blockieren der Räder. Das Auto bleibt <b>lenkbar</b>. Der Bremsweg wird dadurch <b>nicht in jedem Fall kürzer</b>, auf Schnee oder Kies kann er sogar länger sein.</li>
  <li><b>ESP</b> (Schleuderschutz) bremst einzelne Räder, wenn das Auto auszubrechen droht. Die Physik überlistet es nicht: Wer zu schnell in die Kurve fährt, fliegt trotzdem hinaus.</li>
  <li>Der <b>Bremsassistent</b> erkennt eine Notbremsung und baut sofort die volle Bremskraft auf.</li>
</ul>
<h3>Fahrassistenten</h3>
<table class="tbl">
  <tr><th>System</th><th>Was es tut</th><th>Grenzen</th></tr>
  <tr><td><b>Abstandstempomat</b> (ACC)</td><td>Hält Tempo und Abstand zum Vorderfahrzeug</td><td>Stehende Hindernisse und einscherende Fahrzeuge werden teils spät erkannt. Du bleibst für den Abstand verantwortlich.</td></tr>
  <tr><td><b>Spurhalteassistent</b></td><td>Warnt oder lenkt zurück, wenn du die Spur verlässt</td><td>Braucht gut sichtbare Markierungen. In Baustellen, bei Schnee oder abgefahrenen Linien unzuverlässig.</td></tr>
  <tr><td><b>Notbremsassistent</b></td><td>Warnt und bremst bei drohendem Auffahrunfall</td><td>Erkennt nicht alles (z. B. querende Personen in der Nacht). Er ist eine Notfall-Hilfe, kein Ersatz fürs Bremsen.</td></tr>
  <tr><td><b>Totwinkelwarner</b></td><td>Zeigt Fahrzeuge im toten Winkel an</td><td>Schnelle Fahrzeuge und Velos werden evtl. spät erkannt. <b>Schulterblick bleibt Pflicht.</b></td></tr>
  <tr><td><b>Verkehrszeichenerkennung</b></td><td>Zeigt erkannte Signale im Cockpit an</td><td>Kann Signale übersehen oder falsch lesen. Massgebend sind die Signale an der Strasse.</td></tr>
  <tr><td><b>Rückfahrkamera, Parksensoren</b></td><td>Zeigen Hindernisse hinter und neben dem Auto</td><td>Kleine Kinder und tiefe Hindernisse können fehlen. Vor dem Wegfahren und Rückwärtsfahren selbst schauen.</td></tr>
</table>
<p>Wer ein Fahrzeug mit unbekannten Assistenten übernimmt (Mietauto, neues Auto), liest zuerst die <b>Bedienungsanleitung</b> und weiss, wie man sie ausschaltet.</p>
<h3>Einparkassistent (Art. 3 Abs. 3bis VRV)</h3>
<p>Sieht es das System vor, darfst du beim Parkieren das Lenkrad loslassen und sogar aussteigen (Fernsteuerung per Schlüssel oder App). Du musst das Manöver aber <b>überwachen und bei Bedarf abbrechen</b>.</p>
<h3>Automatisiertes Fahren (seit 1. März 2025)</h3>
${dgm('stufen')}
<p>Die <b>Verordnung über das automatisierte Fahren</b> (VAF, SR 741.59) erlaubt drei Anwendungen:</p>
<ul>
  <li><b>Autobahnpilot</b> (Art. 23 VAF): Nur mit einem dafür genehmigten System und nur auf <b>richtungsgetrennten Autobahnen</b>. Ist er nach Anleitung des Herstellers aktiviert, darfst du das Lenkrad loslassen und musst den Verkehr nicht dauernd überwachen.
    <ul>
      <li>Du musst aber <b>bereit bleiben</b> und so sitzen, dass du jederzeit selbst übernehmen kannst. Das <b>Sichtfeld</b> muss frei bleiben. Nichts tun, was die Übernahme verzögern könnte (also z. B. nicht schlafen und nicht den Sitz verlassen).</li>
      <li><b>Sofort übernehmen</b>, wenn das System dich dazu auffordert oder wenn du erkennst (oder erkennen müsstest), dass es nicht mehr sicher und regelkonform fahren kann.</li>
    </ul>
  </li>
  <li><b>Automatisiertes Parkieren</b> (Art. 25 VAF): Das Auto parkiert ohne Fahrer, aber nur auf dafür <b>genehmigten Parkierungsflächen</b> (z. B. in einem Parkhaus).</li>
  <li><b>Führerlose Fahrzeuge</b> (z. B. Shuttlebusse): nur auf vom Kanton genehmigten Strecken. Eine Operatorin oder ein Operator überwacht sie aus der Ferne (Art. 34 und 44 VAF).</li>
</ul>
<p class="note">Die heutigen Fahrassistenten der meisten Autos sind <b>Stufe 2</b>, auch wenn sie «Autopilot» heissen. Hier gilt: Hände am Lenkrad, Blick auf die Strasse.</p>
<h3>Elektroautos</h3>
<ul>
  <li>Bei tiefem Tempo sind sie sehr <b>leise</b>. Fussgänger, Kinder und Sehbehinderte hören sie oft nicht. Deshalb besonders aufmerksam fahren.</li>
  <li>Sie <b>beschleunigen stark</b>, auch aus dem Stand. Gefühlvoll Gas geben, vor allem auf nasser oder glatter Fahrbahn.</li>
  <li>Beim Gaswegnehmen bremst das Auto über die <b>Rekuperation</b> (Energierückgewinnung) teils deutlich ab. Daran gewöhnen, damit Nachfolgende nicht überrascht werden.</li>
  <li>Die Batterie macht sie <b>schwer</b>. Bei einem Unfall wirken grössere Kräfte, und die Ladung (Gewicht) muss beachtet werden.</li>
  <li><b>Ladekabel</b> so legen, dass niemand darüber stolpert. Bei einem Unfall den Rettungskräften sagen, dass es ein Elektroauto ist.</li>
</ul>
<h3>Navi, Handy und Radarwarner</h3>
<ul>
  <li>Navi <b>vor der Fahrt</b> programmieren. Während der Fahrt nur kurze Blicke, Eingaben wenn möglich per Sprache oder durch Beifahrende.</li>
  <li>Telefonieren nur mit <b>Freisprecheinrichtung</b>. Nachrichten lesen und schreiben ist während der Fahrt tabu.</li>
  <li><b>Radarwarner</b> und andere Geräte gegen Verkehrskontrollen sind verboten: schon das Mitführen wird gebüsst, das Gerät eingezogen. Ebenfalls strafbar: eine App oder ein anderes Gerät zum Warnen vor Kontrollen verwenden und öffentlich vor Kontrollen warnen (Art. 98a SVG).</li>
</ul>`,

  partner: `
<h3>Fussgänger</h3>
${dgm('fussgaenger', 'Am Fussgängerstreifen ohne Lichtsignal: anhalten, wenn jemand auf dem Streifen ist oder davor wartet und ersichtlich queren will.')}
${Signs.row([['4.11', 'Standort eines Fussgängerstreifens'], ['1.22', 'Vorsignal (ausserorts)'], ['1.23', 'Kinder'], ['2.59.3', 'Fussgängerzone']])}
<ul>
  <li>Vor Fussgängerstreifen rechtzeitig Tempo mässigen, damit du anhalten kannst. Nicht überholen, wenn vor dem Fahrzeug Fussgänger die Strasse queren.</li>
  <li>Bei Verzweigungen mit Lichtsignal oder Polizei: Wer <b>abbiegt</b>, lässt den Fussgängern auf der Querstrasse den Vortritt (ausser bei grünem Pfeil ohne gelbes Blinklicht).</li>
  <li><b>Blinde</b>, die durch Hochhalten des weissen Stocks zeigen, dass sie queren wollen, haben immer Vortritt.</li>
  <li>Im <b>Kolonnenverkehr</b> auf Strassen ohne Fussgängerstreifen nötigenfalls anhalten, wenn Fussgänger queren wollen.</li>
  <li><b>Tempo-30-Zone</b>: Fussgänger dürfen die Fahrbahn überall queren, haben aber keinen Vortritt. <b>Begegnungszone</b>: Fussgänger haben Vortritt, dürfen Fahrzeuge aber nicht unnötig behindern.</li>
</ul>
<h3>Kinder</h3>
<ul>
  <li>Kinder sind unberechenbar: <b>Tempo reduzieren, bremsbereit</b> sein. Bei Kindern gilt der Vertrauensgrundsatz nicht.</li>
  <li>Kinder <b>bis 12 Jahre</b> dürfen auf dem Trottoir Velo fahren, wenn weder Radweg noch Radstreifen vorhanden sind. Sie müssen Fussgängern den Vortritt lassen.</li>
  <li>Hält ein gekennzeichneter <b>Schulbus</b> mit Warnblinklicht: nur langsam und besonders vorsichtig überholen, nötigenfalls anhalten.</li>
</ul>
<h3>Velo und E-Bike</h3>
${Signs.row([['2.60', 'Radweg'], ['2.63.1', 'Gemeinsamer Rad- und Fussweg'], ['4.08.1', 'Einbahnstrasse: Velos auch entgegen'], ['6.09', 'Radstreifen']])}
<ul>
  <li>Beim Überholen <b>ausreichend seitlichen Abstand</b> halten. Rechne damit, dass Velofahrende Hindernissen ausweichen.</li>
  <li><b>Radstreifen</b> mit ununterbrochener Linie nicht befahren; mit unterbrochener Linie nur, wenn der Veloverkehr nicht behindert wird. Auf und neben Radstreifen nicht parkieren.</li>
  <li>Beim Überqueren eines Radwegs oder Radstreifens (z. B. Einfahrt) Velofahrenden den <b>Vortritt</b> lassen. Beim Abbiegen Velos auf einem Radweg daneben (höchstens 2 m Abstand) vorlassen.</li>
  <li>Beim Rechtsabbiegen auf Velofahrende rechts von dir achten (<b>Spiegel, Schulterblick</b>). Beim Türöffnen auf Velos achten.</li>
</ul>
<h3>Öffentlicher Verkehr</h3>
<ul>
  <li><b>Strassenbahnen</b> haben grundsätzlich Vortritt und werden rechts überholt. Nicht auf den Geleisen halten.</li>
  <li>Müssen Fahrgäste bei einer Haltestelle <b>ohne Schutzinsel</b> auf die Fahrbahn aussteigen: anhalten, bis die Fahrbahn frei ist.</li>
  <li><b>Linienbusse innerorts</b> beim Wegfahren von gekennzeichneten Haltestellen vorlassen.</li>
</ul>
<h3>Lastwagen und toter Winkel</h3>
${dgm('totwinkel', 'Rechts neben und direkt vor einem Lastwagen sieht der Chauffeur fast nichts. Dort nie anhalten.')}
<p>Auch im eigenen Auto gibt es tote Winkel schräg hinten. Darum vor jedem Fahrstreifenwechsel und beim Wegfahren: <b>Spiegel, Schulterblick, blinken</b>.</p>`,

  unfall: `
<h3>Notrufnummern</h3>
<table class="tbl">
  <tr><td><b>117</b></td><td>Polizei</td></tr>
  <tr><td><b>118</b></td><td>Feuerwehr</td></tr>
  <tr><td><b>144</b></td><td>Sanität / Ambulanz</td></tr>
  <tr><td><b>112</b></td><td>Europäischer Notruf</td></tr>
  <tr><td><b>1414</b></td><td>Rega (Rettungshelikopter)</td></tr>
</table>
<h3>Verhalten bei einem Unfall (Art. 51 SVG)</h3>
<ol>
  <li><b>Sofort anhalten.</b></li>
  <li><b>Unfallstelle sichern</b>: Warnblinklicht, Warnweste, Pannensignal.</li>
  <li><b>Alarmieren</b> (144 / 117 / 118).</li>
  <li><b>Erste Hilfe</b> leisten. Bewusstlose, die normal atmen, in die <b>Seitenlage</b> bringen.</li>
</ol>
${dgm('pannensignal', 'Das Pannensignal steht mindestens 50 m hinter dem Fahrzeug, auf Strassen mit schnellem Verkehr mindestens 100 m.')}
<ul>
  <li><b>Personenschaden</b>: Alle Beteiligten müssen für Hilfe sorgen und die <b>Polizei benachrichtigen</b>. Spuren nur verändern, wenn es für die Sicherheit nötig ist.</li>
  <li><b>Nur Sachschaden</b>: Den Geschädigten sofort benachrichtigen und Name und Adresse angeben. Ist das nicht möglich, <b>sofort die Polizei</b> verständigen. Ein Zettel unter dem Scheibenwischer genügt nicht.</li>
  <li>Bei Sachschaden ohne Polizei hilft das <b>Europäische Unfallprotokoll</b>.</li>
  <li>Sich vom Unfallort zu entfernen, ohne seine Pflichten zu erfüllen (<b>Führerflucht</b>), ist strafbar.</li>
</ul>
<h3>Panne</h3>
<ul>
  <li>Fahrzeug möglichst ausserhalb der Fahrbahn abstellen, Warnblinklicht einschalten.</li>
  <li>Pannensignal: mindestens <b>50 m</b> hinter dem Fahrzeug, auf Strassen mit schnellem Verkehr (z. B. Autobahn) mindestens <b>100 m</b>.</li>
  <li>Warnblinker nur zur Warnung: am stehenden Fahrzeug zusätzlich zum Pannensignal, beim Fahren z. B. vor einem Stau oder einer Unfallstelle und beim Abschleppen auf Autobahnen.</li>
  <li>Abgeschleppt wird mit höchstens <b>40 km/h</b>; auf der Autobahn nur bis zur nächsten Ausfahrt.</li>
</ul>`,

  massnahmen: `
<h3>Ordnungsbussen für Geschwindigkeit (nach Abzug der Messtoleranz)</h3>
<table class="tbl">
  <tr><th>Überschreitung</th><th>Innerorts</th><th>Ausserorts / Autostrasse</th><th>Autobahn</th></tr>
  <tr><td>1–5 km/h</td><td>CHF 40</td><td>CHF 40</td><td>CHF 20</td></tr>
  <tr><td>6–10 km/h</td><td>CHF 120</td><td>CHF 100</td><td>CHF 60</td></tr>
  <tr><td>11–15 km/h</td><td>CHF 250</td><td>CHF 160</td><td>CHF 120</td></tr>
  <tr><td>16–20 km/h</td><td>Anzeige</td><td>CHF 240</td><td>CHF 180</td></tr>
  <tr><td>21–25 km/h</td><td>Anzeige</td><td>Anzeige</td><td>CHF 260</td></tr>
</table>
<h3>Administrativmassnahmen (Führerausweis)</h3>
<table class="tbl">
  <tr><th>Widerhandlung</th><th>Innerorts</th><th>Ausserorts / Autostrasse</th><th>Autobahn</th><th>Massnahme (Ersttat)</th></tr>
  <tr><td>leicht</td><td>16–20</td><td>21–25</td><td>26–30</td><td>Verwarnung*</td></tr>
  <tr><td>mittelschwer</td><td>21–24</td><td>26–29</td><td>31–34</td><td>Entzug mind. 1 Monat</td></tr>
  <tr><td>schwer</td><td>ab 25</td><td>ab 30</td><td>ab 35</td><td>Entzug mind. 3 Monate</td></tr>
</table>
<p class="small">* Verwarnung nur, wenn in den letzten 2 Jahren kein Ausweisentzug und keine andere Administrativmassnahme verfügt wurde, sonst Entzug von mindestens 1 Monat. Zusätzlich gibt es eine Strafe (Busse). Bei Rückfällen werden die Massnahmen strenger. Für Neulenkende kommen die Folgen in der Probezeit hinzu.</p>
<h3>Alkohol</h3>
<ul>
  <li>0,5–0,79 ‰ ohne weitere Widerhandlung: <b>leichte</b> Widerhandlung; mit einer weiteren Widerhandlung: mittelschwer.</li>
  <li>Ab <b>0,8 ‰</b>: <b>schwere</b> Widerhandlung, Entzug mindestens 3 Monate.</li>
</ul>
<h3>Rasertatbestand (Art. 90 Abs. 4 SVG)</h3>
<p>Als Raser gilt in jedem Fall, wer die Höchstgeschwindigkeit überschreitet um mindestens:</p>
<table class="tbl">
  <tr><th>Höchstgeschwindigkeit</th><th>Überschreitung</th><th>Beispiel</th></tr>
  <tr><td>bis 30 km/h</td><td>40 km/h</td><td>70 statt 30</td></tr>
  <tr><td>bis 50 km/h</td><td>50 km/h</td><td>100 statt 50</td></tr>
  <tr><td>bis 80 km/h</td><td>60 km/h</td><td>140 statt 80</td></tr>
  <tr><td>über 80 km/h</td><td>80 km/h</td><td>200 statt 120</td></tr>
</table>
<p>Folgen: Verbrechen mit Freiheitsstrafe (seit Oktober 2023 haben die Gerichte mehr Ermessen) und ein langer Führerausweisentzug.</p>`
};
