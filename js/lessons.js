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
  <tr><th>Strasse</th><th>km/h</th></tr>
  <tr><td>Innerorts</td><td><b>50</b></td></tr>
  <tr><td>Ausserorts</td><td><b>80</b></td></tr>
  <tr><td>Autostrassen</td><td><b>100</b></td></tr>
  <tr><td>Autobahnen</td><td><b>120</b></td></tr>
</table>
<ul>
  <li><b>Personenwagen mit Anhänger</b>: ausserorts 80 km/h. Auf Autobahnen und Autostrassen <b>100 km/h</b>, wenn das Gespann dafür zugelassen ist (Anhänger bis 3,5 t).</li>
  <li><b>Spikesreifen</b>: höchstens <b>80 km/h</b>, auf Autobahnen und Autostrassen verboten, erlaubt vom 1. November bis 30. April.</li>
  <li><b>Tempo-30-Zone</b>: höchstens 30 km/h, in der Regel Rechtsvortritt. <b>Begegnungszone</b>: höchstens <b>20 km/h</b>, Fussgänger haben Vortritt.</li>
</ul>
<h3>Geschwindigkeit anpassen (Art. 32 SVG, Art. 4 VRV)</h3>
<p>Die Höchstgeschwindigkeit ist eine <b>Obergrenze</b>, keine Richtgeschwindigkeit. Passe dein Tempo an Sicht, Strassen-, Verkehrs- und Witterungsverhältnisse sowie an dein Fahrzeug an.</p>
<ul>
  <li>Du musst immer <b>innerhalb der überblickbaren Strecke</b> anhalten können.</li>
  <li>Auf schmalen Strassen, wo das Kreuzen schwierig ist: innerhalb der <b>halben</b> überblickbaren Strecke anhalten können.</li>
  <li>Wo Kinder, ältere Menschen oder unklare Situationen sind: Tempo reduzieren und bremsbereit sein.</li>
</ul>
<h3>Anhalteweg – Faustregeln</h3>
<table class="tbl">
  <tr><th>Grösse</th><th>Formel</th><th>Beispiel 50 km/h</th></tr>
  <tr><td>Reaktionsweg (1 s)</td><td>(km/h ÷ 10) × 3</td><td>15 m</td></tr>
  <tr><td>Bremsweg normal</td><td>(km/h ÷ 10)²</td><td>25 m</td></tr>
  <tr><td>Bremsweg Gefahrenbremsung</td><td>(km/h ÷ 10)² ÷ 2</td><td>12,5 m</td></tr>
  <tr><td><b>Anhalteweg</b></td><td>Reaktionsweg + Bremsweg</td><td><b>40 m</b> (normal)</td></tr>
</table>
<ul>
  <li><b>Doppelte Geschwindigkeit → vierfacher Bremsweg</b> (der Bremsweg wächst im Quadrat).</li>
  <li>Nässe, Schnee, Eis, Laub, abgefahrene Reifen und Beladung verlängern den Bremsweg.</li>
  <li>Müdigkeit, Ablenkung, Alkohol, Drogen und Medikamente verlängern die Reaktionszeit und damit den Reaktionsweg.</li>
</ul>
<p>➡️ Probiere den <a href="#/rechner">Anhalteweg-Rechner</a> aus.</p>`,

  vortritt: `
<h3>Rangordnung</h3>
<ol>
  <li><b>Weisungen der Polizei</b> gehen allen anderen Regeln vor, auch Lichtsignalen.</li>
  <li><b>Lichtsignale</b></li>
  <li><b>Signale und Markierungen</b></li>
  <li><b>Allgemeine Verkehrsregeln</b> (z.B. Rechtsvortritt)</li>
</ol>
<h3>Rechtsvortritt (Art. 36 SVG)</h3>
<p>An Verzweigungen ohne Signale hat das Fahrzeug <b>von rechts</b> Vortritt. Wer Vortritt hat, muss trotzdem vorsichtig fahren.</p>
<h3>Vortrittssignale</h3>
<ul>
  <li><b>Stop</b>: An der Haltelinie (ununterbrochene Linie) <b>immer anhalten</b>, danach Vortritt gewähren.</li>
  <li><b>Kein Vortritt</b>: Vortritt gewähren, anhalten nur wenn nötig (Wartelinie = unterbrochene Linie).</li>
  <li><b>Hauptstrasse</b>: Du hast an Verzweigungen Vortritt. <b>Ende der Hauptstrasse</b>: danach meistens Rechtsvortritt.</li>
</ul>
<h3>Wichtige Sonderfälle</h3>
<ul>
  <li><b>Linksabbiegen</b>: dem Gegenverkehr den Vortritt lassen.</li>
  <li><b>Kreisverkehr</b>: Wer im Kreisel fährt, hat Vortritt. Beim Einfahren nicht blinken; beim Verlassen <b>rechts blinken</b>.</li>
  <li><b>Schienenfahrzeuge</b> (Tram, Zug) haben grundsätzlich Vortritt.</li>
  <li><b>Linienbusse innerorts</b>: Will ein Bus von einer gekennzeichneten Haltestelle wegfahren, musst du verlangsamen und nötigenfalls anhalten.</li>
  <li><b>Fussgänger am Fussgängerstreifen</b> (ohne Lichtsignal oder Polizei): Vortritt, wenn sie auf dem Streifen sind oder davor warten und ersichtlich queren wollen. Gegenüber Strassenbahnen haben sie keinen Vortritt.</li>
  <li>Wer aus <b>Garagen, Parkplätzen, Hofausfahrten, Feldwegen</b> o.ä. auf die Strasse fährt, hat <b>keinen Vortritt</b> und muss auch Fussgängern auf dem Trottoir den Vortritt lassen.</li>
  <li><b>Blaulicht und Wechselklanghorn</b>: sofort freie Bahn verschaffen, nötigenfalls anhalten.</li>
  <li><b>Bergstrassen</b>: Ist das Kreuzen nicht möglich, muss grundsätzlich das <b>talwärts</b> fahrende Fahrzeug ausweichen bzw. zurückfahren, ausser das bergwärts fahrende ist näher bei einer Ausweichstelle. Schwere Fahrzeuge haben Vortritt vor leichten. Auf signalisierten Bergpoststrassen haben Postautos Vortritt.</li>
</ul>`,

  signale: `
<h3>Signalgruppen erkennen</h3>
<ul>
  <li><b>Gefahrensignale</b>: rot umrandetes Dreieck, weisser Grund.</li>
  <li><b>Vorschriftssignale</b>: rund. Verbote mit rotem Rand, Gebote blau mit weissem Symbol.</li>
  <li><b>Hinweissignale</b>: meist rechteckig/quadratisch, blau.</li>
  <li><b>Wegweiser</b>: <b>grün</b> = Autobahn/Autostrasse, <b>blau</b> = Hauptstrasse, <b>weiss</b> = Nebenstrasse.</li>
</ul>
<p>➡️ Alle Signale mit Erklärung findest du im <a href="#/signale">Signal-Trainer</a>.</p>
<h3>Lichtsignale</h3>
<div class="lights">
  <figure>${Signs.trafficLight('g')}<figcaption><b>Grün</b>: Fahrt frei (Vortritt anderer trotzdem beachten, z.B. beim Abbiegen).</figcaption></figure>
  <figure>${Signs.trafficLight('y')}<figcaption><b>Gelb</b>: Halt, sofern das Anhalten noch sicher möglich ist.</figcaption></figure>
  <figure>${Signs.trafficLight('r')}<figcaption><b>Rot</b>: Halt.</figcaption></figure>
  <figure>${Signs.trafficLight('ry')}<figcaption><b>Rot + Gelb</b>: Halt, gleich wird es grün. Noch nicht losfahren.</figcaption></figure>
</div>
<ul>
  <li><b>Gelbes Blinklicht</b>: mahnt zu besonderer Vorsicht.</li>
  <li><b>Rotes Blinklicht</b> (z.B. Bahnübergang, Feuerwehrausfahrt): Halt.</li>
  <li>Velofahrende dürfen bei Rot nur rechts abbiegen, wo dies mit einer Zusatztafel erlaubt ist.</li>
</ul>
<h3>Markierungen</h3>
<ul>
  <li><b>Sicherheitslinie</b> (weiss, ununterbrochen): darf nicht überfahren werden.</li>
  <li><b>Leitlinie</b> (weiss, unterbrochen): darf überfahren werden, wenn es die Verkehrslage erlaubt.</li>
  <li><b>Doppellinie</b> Sicherheitslinie + Leitlinie: Überfahren nur von der Seite der Leitlinie her erlaubt.</li>
  <li><b>Sperrfläche</b> (schraffiert): darf nicht befahren werden.</li>
  <li><b>Haltelinie</b> (ununterbrochen, quer) gehört zum Stop. <b>Wartelinie</b> (unterbrochen, quer) gehört zu «Kein Vortritt».</li>
  <li><b>Fussgängerstreifen</b> sind in der Schweiz <b>gelb</b>.</li>
  <li><b>Gelbe ununterbrochene Linie</b> am Fahrbahnrand: Halten verboten. <b>Gelbe unterbrochene Linie</b>: Parkieren verboten.</li>
  <li><b>Velostreifen</b> (gelb): mit ununterbrochener Linie nicht befahren; mit unterbrochener Linie nur, wenn Velofahrende dadurch nicht behindert werden.</li>
  <li><b>Parkfelder</b>: weiss = Parkieren erlaubt (oft gebührenpflichtig, Signale beachten), blau = Blaue Zone (Parkscheibe), gelb = für bestimmte Berechtigte reserviert.</li>
</ul>`,

  ueberholen: `
<h3>Überholen (Art. 35 SVG)</h3>
<ul>
  <li>Grundsätzlich <b>links</b> überholen, nur wenn genügend Raum und Sicht vorhanden sind und niemand gefährdet wird.</li>
  <li><b>Verboten</b> vor Kuppen, in unübersichtlichen Kurven, vor Bahnübergängen ohne Schranken und überall, wo die Sicht nicht reicht oder eine Sicherheitslinie bzw. das Signal «Überholen verboten» es untersagt.</li>
  <li>Fahrzeuge, die zum <b>Linksabbiegen eingespurt</b> haben, darf man <b>rechts</b> überholen.</li>
  <li><b>Strassenbahnen</b> werden grundsätzlich <b>rechts</b> überholt.</li>
  <li>Wer überholt wird, darf seine Geschwindigkeit <b>nicht erhöhen</b>.</li>
  <li>Velofahrende, Fussgänger und Reiter mit <b>ausreichendem seitlichem Abstand</b> überholen. Rechne damit, dass Velofahrende Hindernissen ausweichen.</li>
</ul>
<h3>Rechtsvorbeifahren und Reissverschluss (seit 2021)</h3>
<ul>
  <li>Auf Autobahnen und Autostrassen mit mehreren Fahrstreifen ist im <b>Kolonnenverkehr</b> das <b>Rechtsvorbeifahren</b> erlaubt. <b>Rechtsüberholen</b> durch Ausschwenken und Wiedereinbiegen bleibt <b>verboten</b>.</li>
  <li>Endet ein Fahrstreifen, gilt das <b>Reissverschlussprinzip</b>: Fahrzeuge auf dem durchgehenden Streifen müssen das abwechselnde Einfügen ermöglichen.</li>
</ul>
<h3>Abstand</h3>
<ul>
  <li>Halte zum vorderen Fahrzeug mindestens <b>2 Sekunden</b> Abstand (bei Nässe, schlechter Sicht oder Glätte deutlich mehr).</li>
  <li>So geht's: Merke dir einen festen Punkt. Fährt das vordere Fahrzeug daran vorbei, zähle «einundzwanzig, zweiundzwanzig». Erst danach solltest du den Punkt erreichen.</li>
</ul>
<h3>Einspuren</h3>
<p>Zum Linksabbiegen frühzeitig gegen die Strassenmitte einspuren (in Einbahnstrassen an den linken Rand), zum Rechtsabbiegen an den rechten Rand.</p>`,

  parkieren: `
<h3>Begriffe (Art. 19 VRV)</h3>
<ul>
  <li><b>Halten</b>: freiwilliges Anhalten zum Ein- oder Aussteigenlassen von Personen oder zum Güterumschlag.</li>
  <li><b>Parkieren</b>: Abstellen des Fahrzeugs, das nicht bloss dem Ein-/Aussteigenlassen oder dem Güterumschlag dient.</li>
  <li><b>Verkehrsbedingtes Anhalten</b> (Rotlicht, Stau) ist weder Halten noch Parkieren.</li>
</ul>
<h3>Halten verboten</h3>
<ul>
  <li>auf <b>Fussgängerstreifen</b> und, wo keine Markierung vorhanden ist, <b>näher als 5 m davor</b>;</li>
  <li>auf <b>Bahnübergängen</b>, an unübersichtlichen Stellen (Kurven, Kuppen);</li>
  <li>auf Autobahnen und Autostrassen (ausser in Notfällen);</li>
  <li>wo eine <b>gelbe ununterbrochene Linie</b> oder das Signal «Halten verboten» es verbietet.</li>
  <li>Näher als <b>10 m vor und nach Haltestellentafeln</b> des öffentlichen Verkehrs ist Halten nur zum Ein- und Aussteigenlassen von Personen erlaubt.</li>
</ul>
<h3>Parkieren verboten</h3>
<ul>
  <li>überall, wo das Halten verboten ist;</li>
  <li>auf <b>Hauptstrassen ausserorts</b>;</li>
  <li>bei Verzweigungen näher als <b>5 m</b> von der Querfahrbahn;</li>
  <li>vor fremden Garagen- und Grundstückseinfahrten;</li>
  <li>auf dem <b>Trottoir</b>, sofern es nicht durch Signale oder Markierungen ausdrücklich erlaubt ist;</li>
  <li>wo eine <b>gelbe unterbrochene Linie</b> oder das Signal «Parkieren verboten» es verbietet.</li>
</ul>
<h3>Richtig abstellen</h3>
<ul>
  <li>Grundsätzlich am <b>rechten Fahrbahnrand</b> in Fahrtrichtung.</li>
  <li>Motor abstellen, Handbremse anziehen. Im Gefälle Gang einlegen und Räder gegen den Randstein einschlagen.</li>
</ul>
<h3>Blaue Zone</h3>
<ul>
  <li>Parkieren mit <b>Parkscheibe</b> an Werktagen (Mo–Sa) tagsüber, in der Regel für <b>1 Stunde</b>.</li>
  <li>Die Parkscheibe auf den <b>nächsten Halbstunden- bzw. Stundenstrich nach der Ankunft</b> einstellen. Nachstellen ist verboten.</li>
  <li>An Sonn- und allgemeinen Feiertagen ist keine Parkscheibe nötig (ausser eine Zusatztafel sagt etwas anderes).</li>
  <li>Zusatztafeln vor Ort gehen vor. Sie können andere Zeiten oder Parkdauern festlegen.</li>
</ul>`,

  autobahn: `
<h3>Grundsätze</h3>
<ul>
  <li><b>Vignette</b> (CHF 40, als Klebe- oder E-Vignette) für Autobahnen und Autostrassen. Gültig vom <b>1. Dezember des Vorjahres bis 31. Januar des Folgejahres</b>.</li>
  <li>Höchstgeschwindigkeit <b>120 km/h</b> (Autostrasse 100 km/h), sofern nicht anders signalisiert.</li>
  <li>Grundsätzlich den <b>rechten Fahrstreifen</b> benützen, die linken Streifen zum Überholen.</li>
  <li><b>Verboten</b>: Wenden, Rückwärtsfahren, Halten (ausser Notfall), Befahren des Pannenstreifens (ausser Panne/Notfall oder wenn signalisiert).</li>
  <li>Ausfahrt verpasst? <b>Bis zur nächsten Ausfahrt weiterfahren.</b></li>
</ul>
<h3>Ein- und Ausfahren</h3>
<ul>
  <li>Auf dem Einfahrtsstreifen <b>beschleunigen</b> und dem Verkehr auf der Autobahn den Vortritt lassen.</li>
  <li>Zum Ausfahren frühzeitig auf den Verzögerungsstreifen wechseln und erst dort abbremsen.</li>
</ul>
<h3>Rettungsgasse (seit 2021 Pflicht)</h3>
<p>Sobald der Verkehr <b>stockt oder stillsteht</b>, eine Gasse für Einsatzfahrzeuge bilden, und zwar zwischen dem <b>linken</b> und dem rechts daneben liegenden Fahrstreifen. Wer links fährt, weicht nach links aus; alle anderen weichen nach rechts aus. Der Pannenstreifen ist nicht die Rettungsgasse.</p>
<h3>Panne auf der Autobahn</h3>
<ol>
  <li>Wenn möglich auf den Pannenstreifen oder in eine Nische fahren, <b>Warnblinklicht</b> einschalten.</li>
  <li>Warnweste anziehen (empfohlen), alle Personen <b>hinter die Leitplanke</b> bringen.</li>
  <li><b>Pannensignal</b> mindestens <b>100 m</b> hinter dem Fahrzeug aufstellen (auf übrigen Strassen mindestens 50 m).</li>
  <li>Hilfe über eine Notrufsäule oder per Telefon anfordern.</li>
</ol>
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
  <li>Bei Dämmerung, Dunkelheit, schlechter Sicht und in <b>Tunnels</b>: <b>Abblendlicht</b> (Tagfahrlicht genügt nicht, weil die Rücklichter fehlen können).</li>
  <li><b>Fernlicht</b> abblenden beim Kreuzen, beim Hinterherfahren und wenn andere geblendet werden könnten.</li>
  <li><b>Nebelschlussleuchte</b> nur bei Sichtweiten <b>unter 50 m</b>.</li>
  <li>Wirst du geblendet: Blick an den rechten Fahrbahnrand, Tempo reduzieren.</li>
</ul>
<h3>Wetter und Fahrbahn</h3>
<ul>
  <li><b>Aquaplaning</b>: Gas wegnehmen, auskuppeln, Lenkrad ruhig halten, nicht bremsen.</li>
  <li><b>Glatteis</b> zuerst auf Brücken, in Waldschneisen und an schattigen Stellen.</li>
  <li>Bei Nässe, Schnee und Laub: grösserer Abstand, sanft bremsen und lenken.</li>
</ul>
<h3>Winter</h3>
<ul>
  <li>In der Schweiz gibt es <b>keine generelle Winterreifenpflicht</b>. Das Fahrzeug muss aber den Verhältnissen entsprechend ausgerüstet sein. Wer mit ungeeigneten Reifen den Verkehr behindert oder einen Unfall verursacht, riskiert eine Busse bzw. eine Mitschuld.</li>
  <li><b>Mindestprofiltiefe: 1,6 mm</b> (für Winterreifen werden mindestens 4 mm empfohlen).</li>
  <li><b>Schneeketten</b> sind obligatorisch, wo ein Signal sie vorschreibt.</li>
  <li>Vor der Fahrt <b>alle Scheiben</b>, Lichter und das <b>Dach</b> von Schnee und Eis befreien. Ein «Guckloch» genügt nicht.</li>
</ul>
<h3>Wild</h3>
<ul>
  <li>Bei Wildwechsel-Signal Tempo reduzieren. Steht Wild auf der Strasse: abblenden, hupen, bremsen. Keine riskanten Ausweichmanöver.</li>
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

  partner: `
<h3>Fussgänger</h3>
<ul>
  <li>Am <b>Fussgängerstreifen</b> ohne Lichtsignal haben Fussgänger Vortritt, wenn sie sich auf dem Streifen befinden oder davor warten und ersichtlich queren wollen: anhalten!</li>
  <li><b>Blinde</b> mit weissem Stock (oder Blindenhund), die die Fahrbahn queren wollen: anhalten.</li>
  <li>In der <b>Tempo-30-Zone</b> dürfen Fussgänger die Fahrbahn überall überqueren, haben aber keinen Vortritt.</li>
  <li>In der <b>Begegnungszone</b> haben Fussgänger Vortritt, dürfen Fahrzeuge aber nicht unnötig behindern.</li>
</ul>
<h3>Kinder</h3>
<ul>
  <li>Kinder sind unberechenbar: <b>Tempo reduzieren, bremsbereit</b>, auf Kinder am Strassenrand achten. Der Vertrauensgrundsatz gilt nicht.</li>
  <li>Kinder <b>bis 12 Jahre</b> dürfen mit dem Velo auf dem Trottoir fahren, wenn kein Radweg oder Velostreifen vorhanden ist (mit Rücksicht auf Fussgänger).</li>
</ul>
<h3>Velo und E-Bike</h3>
<ul>
  <li>Beim Überholen <b>ausreichend seitlichen Abstand</b> halten.</li>
  <li><b>Velostreifen</b> mit ununterbrochener Linie nicht befahren; mit unterbrochener Linie nur, wenn Velofahrende nicht behindert werden.</li>
  <li>Beim Rechtsabbiegen auf Velofahrende rechts von dir achten (<b>Spiegel, Schulterblick</b>).</li>
  <li>Beim Türöffnen auf Velos achten.</li>
</ul>
<h3>Öffentlicher Verkehr</h3>
<ul>
  <li><b>Strassenbahnen</b> haben grundsätzlich Vortritt und werden rechts überholt.</li>
  <li>Hält eine Strassenbahn an einer Haltestelle <b>ohne Schutzinsel</b>, musst du den Fahrgästen das Ein- und Aussteigen ermöglichen und nötigenfalls anhalten.</li>
  <li><b>Linienbusse innerorts</b> beim Wegfahren von gekennzeichneten Haltestellen vorlassen.</li>
</ul>
<h3>Lastwagen und toter Winkel</h3>
<p>Lastwagen- und Buslenkende sehen seitlich und direkt vor dem Fahrzeug viel nicht. Halte dich nie im toten Winkel auf, besonders nicht rechts neben einem abbiegenden Lastwagen.</p>`,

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
  <li><b>Unfallstelle sichern</b>: Warnblinklicht, Warnweste, Pannensignal (mind. 50 m, auf Strassen mit schnellem Verkehr mind. 100 m).</li>
  <li><b>Alarmieren</b> (144 / 117 / 118).</li>
  <li><b>Erste Hilfe</b> leisten. Bewusstlose, die normal atmen, in die <b>Seitenlage</b> bringen.</li>
</ol>
<ul>
  <li><b>Personenschaden</b>: Alle Beteiligten müssen für Hilfe sorgen und die <b>Polizei benachrichtigen</b>. Spuren nur verändern, wenn es für die Sicherheit nötig ist.</li>
  <li><b>Nur Sachschaden</b>: Den Geschädigten sofort benachrichtigen und Name und Adresse angeben. Ist das nicht möglich, <b>sofort die Polizei</b> verständigen. Ein Zettel unter dem Scheibenwischer genügt nicht.</li>
  <li>Bei Sachschaden ohne Polizei hilft das <b>Europäische Unfallprotokoll</b>.</li>
  <li>Sich vom Unfallort zu entfernen, ohne seine Pflichten zu erfüllen (<b>Führerflucht</b>), ist strafbar.</li>
</ul>
<h3>Panne</h3>
<ul>
  <li>Fahrzeug möglichst ausserhalb der Fahrbahn abstellen, Warnblinklicht einschalten.</li>
  <li>Pannensignal: mindestens <b>50 m</b> hinter dem Fahrzeug, auf Strassen mit schnellem Verkehr (z.B. Autobahn) mindestens <b>100 m</b>.</li>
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
