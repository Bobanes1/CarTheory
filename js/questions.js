/* Fragenkatalog. Jede Frage hat 3 Antworten, davon sind 1 oder 2 richtig (c = Indizes der richtigen Antworten). */
(function () {
  const Q = [];
  let n = 0;
  const q = (cat, text, a, c, exp, sign) => Q.push({ id: cat + '-' + (++n), cat, text, a, c, exp, sign });

  // ---------------- Weg zum Führerausweis ----------------
  q('ausweis', 'Ab welchem Alter kann der Lernfahrausweis der Kategorie B erteilt werden?',
    ['16 Jahre', '17 Jahre', '18 Jahre'], [1],
    'Seit 2021 erhältst du den Lernfahrausweis Kat. B ab 17 Jahren.');
  q('ausweis', 'Du bist 18 Jahre alt und hast soeben den Lernfahrausweis erhalten. Wann darfst du frühestens zur praktischen Prüfung?',
    ['Sobald ich mich bereit fühle', 'Frühestens 12 Monate nach Erhalt des Lernfahrausweises', 'Frühestens nach 6 Monaten'], [1],
    'Wer den Lernfahrausweis vor dem 20. Geburtstag erhält, muss ihn mindestens 12 Monate besitzen, bevor er zur praktischen Prüfung darf.');
  q('ausweis', 'Welche Voraussetzungen muss eine private Begleitperson bei einer Lernfahrt erfüllen?',
    ['Sie muss mindestens 23 Jahre alt sein', 'Sie muss seit mindestens 3 Jahren den Führerausweis der entsprechenden Kategorie besitzen (nicht auf Probe)', 'Sie muss eine Fahrlehrerausbildung haben'], [0, 1],
    'Begleitpersonen: mindestens 23 Jahre alt und seit mindestens 3 Jahren im Besitz des definitiven Führerausweises der Kategorie.');
  q('ausweis', 'Wie lange dauert die Probezeit nach bestandener praktischer Prüfung?',
    ['2 Jahre', '3 Jahre', '5 Jahre'], [1],
    'Der Führerausweis auf Probe hat eine Probezeit von 3 Jahren.');
  q('ausweis', 'Bis wann musst du den WAB-Kurs (Weiterausbildung) besuchen?',
    ['Innerhalb von 12 Monaten nach Erhalt des Führerausweises auf Probe', 'Irgendwann während der 3-jährigen Probezeit', 'Vor der praktischen Prüfung'], [0],
    'Der eintägige WAB-Kurs muss innerhalb von 12 Monaten nach Erhalt des Führerausweises auf Probe besucht werden.');
  q('ausweis', 'Während der Probezeit wird dir der Ausweis zum ersten Mal wegen einer Widerhandlung entzogen. Was gilt zusätzlich?',
    ['Die Probezeit wird um 1 Jahr verlängert', 'Der Ausweis verfällt sofort', 'Es gibt keine zusätzlichen Folgen'], [0],
    'Beim ersten Entzug in der Probezeit wird die Probezeit um ein Jahr verlängert.');
  q('ausweis', 'Was passiert bei einer zweiten Widerhandlung mit Ausweisentzug während der Probezeit?',
    ['Der Führerausweis auf Probe verfällt', 'Die Probezeit wird nochmals um 1 Jahr verlängert', 'Ein neuer Lernfahrausweis ist frühestens nach 1 Jahr und nur mit einem verkehrspsychologischen Gutachten möglich'], [0, 2],
    'Bei der zweiten Widerhandlung mit Entzug verfällt der Ausweis. Neues Gesuch frühestens 1 Jahr nach der Widerhandlung, mit positivem verkehrspsychologischem Gutachten.');
  q('ausweis', 'Welche Kurse sind für den Führerausweis Kat. B Pflicht?',
    ['Nothelferkurs', 'Verkehrskundeunterricht (VKU)', 'Fahrsicherheitstraining auf der Rennstrecke vor der Theorieprüfung'], [0, 1],
    'Pflicht sind Nothelferkurs (vor dem Gesuch), VKU (vor der praktischen Prüfung) und nach der Prüfung der WAB-Kurs.');
  q('ausweis', 'Wie lange ist der Lernfahrausweis gültig?',
    ['12 Monate', '24 Monate', 'Unbegrenzt'], [1],
    'Der Lernfahrausweis ist 24 Monate gültig.');
  q('ausweis', 'Was muss bei einer Lernfahrt am Fahrzeug angebracht sein?',
    ['Ein gut sichtbares «L»-Schild hinten', 'Ein «P»-Schild hinten', 'Nichts, wenn die Begleitperson über 23 ist'], [0],
    'Bei Lernfahrten muss hinten ein gut sichtbares «L»-Schild (blaues L auf weissem Grund) angebracht sein.');
  q('ausweis', 'Wie alt darf der Nothelferkurs-Ausweis beim Gesuch um den Lernfahrausweis höchstens sein?',
    ['2 Jahre', '6 Jahre', '10 Jahre'], [1],
    'Der Nothelferkurs darf beim Gesuch höchstens 6 Jahre zurückliegen.');
  q('ausweis', 'Wie viele Punkte brauchst du, um die Basistheorieprüfung zu bestehen (Maximum 150)?',
    ['120 Punkte', '135 Punkte', '150 Punkte'], [1],
    '50 Fragen à 3 Punkte = 150 Punkte. Bestanden ab 135 Punkten, d.h. höchstens 15 Fehlerpunkte.');
  q('ausweis', 'Welcher Alkoholgrenzwert gilt für die Begleitperson einer Lernfahrt?',
    ['0,1 ‰ (Alkoholverbot)', '0,5 ‰', '0,8 ‰'], [0],
    'Für Begleitpersonen bei Lernfahrten gilt wie für Lernfahrende das Alkoholverbot (0,1 ‰).');

  // ---------------- Grundregeln ----------------
  q('grund', 'Kinder stehen am Strassenrand. Wie verhältst du dich?',
    ['Mit besonderer Vorsicht, denn Kinder können sich unberechenbar verhalten', 'Normal weiterfahren, Kinder kennen die Regeln', 'Tempo reduzieren und bremsbereit sein'], [0, 2],
    'Gegenüber Kindern gilt der Vertrauensgrundsatz nicht. Tempo reduzieren und bremsbereit sein.');
  q('grund', 'Was besagt der Vertrauensgrundsatz?',
    ['Ich darf darauf vertrauen, dass sich andere korrekt verhalten, ausser es gibt Anzeichen für das Gegenteil', 'Ich darf in jedem Fall darauf vertrauen, dass andere korrekt fahren', 'Ich darf darauf vertrauen, dass Kinder am Strassenrand stehen bleiben'], [0],
    'Der Vertrauensgrundsatz gilt nicht, wenn konkrete Anzeichen für Fehlverhalten bestehen, und nicht gegenüber Kindern.');
  q('grund', 'Darfst du während der Fahrt mit dem Handy am Ohr telefonieren?',
    ['Ja, wenn ich langsam fahre', 'Nein, telefonieren ist nur mit Freisprecheinrichtung erlaubt', 'Ja, solange ich vor einem Rotlicht warte'], [1],
    'Telefonieren ohne Freisprecheinrichtung ist während der Fahrt verboten, auch beim verkehrsbedingten Anhalten.');
  q('grund', 'Was musst du vor jeder Richtungsänderung tun?',
    ['Rechtzeitig blinken', 'Auf den nachfolgenden Verkehr achten (Spiegel, Schulterblick)', 'Hupen'], [0, 1],
    'Vor Richtungsänderungen: Spiegel, Schulterblick, rechtzeitig blinken. Hupen ist nur bei Gefahr erlaubt.');
  q('grund', 'Wann darfst du die Hupe (Warnsignal) benützen?',
    ['Wenn es die Verkehrssicherheit erfordert', 'Um Bekannte zu grüssen', 'Um langsame Fahrzeuge anzutreiben'], [0],
    'Warnsignale sind nur erlaubt, wenn es die Verkehrssicherheit erfordert.');
  q('grund', 'Du wartest vor geschlossenen Bahnschranken. Was gilt für den Motor?',
    ['Motor abstellen', 'Motor laufen lassen, damit das Auto warm bleibt', 'Unnötiges Laufenlassen des Motors ist verboten'], [0, 2],
    'Vermeidbares Laufenlassen des Motors ist verboten, etwa beim Warten vor Bahnschranken.');
  q('grund', 'Was gilt beim Rückwärtsfahren?',
    ['Mit besonderer Vorsicht fahren; bei ungenügender Sicht eine Hilfsperson beiziehen', 'Auf der Autobahn erlaubt, wenn man eine Ausfahrt verpasst hat', 'Über längere Strecken nur, wenn Weiterfahren oder Wenden nicht möglich ist'], [0, 2],
    'Rückwärtsfahren auf Autobahnen ist verboten. Längere Strecken nur, wenn Weiterfahren oder Wenden nicht möglich ist.');
  q('grund', 'Worauf musst du achten, wenn du die Autotür öffnest?',
    ['Dass niemand gefährdet wird, z.B. Velofahrende', 'Auf nichts, nachfolgende Velofahrende müssen aufpassen', 'Mit der vom Türgriff weiter entfernten Hand öffnen hilft, nach hinten zu schauen'], [0, 2],
    'Türen dürfen nur geöffnet werden, wenn niemand gefährdet wird. Der «holländische Griff» erzwingt den Blick nach hinten.');
  q('grund', 'Wer muss im Auto den Sicherheitsgurt tragen?',
    ['Alle Insassen auf Sitzen mit Gurten', 'Nur Lenker/in und Beifahrer/in', 'Auf Kurzstrecken innerorts niemand'], [0],
    'Die Gurtpflicht gilt für alle Insassen auf Sitzen, die mit Gurten ausgerüstet sind.');
  q('grund', 'Ein 8-jähriges Kind ist 130 cm gross. Wie muss es im Auto gesichert werden?',
    ['Mit einer geeigneten, zugelassenen Kinderrückhaltevorrichtung', 'Mit dem normalen Sicherheitsgurt genügt', 'Es darf ungesichert hinten sitzen'], [0],
    'Kinder unter 12 Jahren, die kleiner als 150 cm sind, müssen mit einer geeigneten Kinderrückhaltevorrichtung gesichert werden.');
  q('grund', 'Wann darfst du einen rückwärtsgerichteten Kindersitz auf dem Beifahrersitz montieren?',
    ['Nur wenn der Beifahrer-Airbag ausgeschaltet ist', 'Immer', 'Nie'], [0],
    'Ein auslösender Airbag kann ein Kind im rückwärtsgerichteten Sitz schwer verletzen.');
  q('grund', 'Wo fährst du grundsätzlich auf einer Strasse mit Gegenverkehr?',
    ['Rechts', 'In der Strassenmitte', 'Dort, wo die Fahrbahn am besten ist'], [0],
    'In der Schweiz gilt das Rechtsfahrgebot.');
  q('grund', 'Was ist während der Fahrt verboten?',
    ['Verrichtungen, die das Bedienen des Fahrzeugs erschweren', 'Fahren in übermüdetem Zustand', 'Radio hören in normaler Lautstärke'], [0, 1],
    'Du musst das Fahrzeug ständig beherrschen und fahrfähig sein. Radio in normaler Lautstärke ist erlaubt.');

  // ---------------- Geschwindigkeit ----------------
  q('tempo', 'Wie hoch ist die allgemeine Höchstgeschwindigkeit innerorts?',
    ['40 km/h', '50 km/h', '60 km/h'], [1], 'Innerorts gilt allgemein 50 km/h.');
  q('tempo', 'Wie hoch ist die allgemeine Höchstgeschwindigkeit ausserorts (ohne Autobahn und Autostrasse)?',
    ['80 km/h', '90 km/h', '100 km/h'], [0], 'Ausserorts gilt allgemein 80 km/h.');
  q('tempo', 'Wie hoch ist die allgemeine Höchstgeschwindigkeit auf Autostrassen?',
    ['80 km/h', '100 km/h', '120 km/h'], [1], 'Auf Autostrassen gilt allgemein 100 km/h.');
  q('tempo', 'Wie hoch ist die allgemeine Höchstgeschwindigkeit auf Autobahnen?',
    ['100 km/h', '120 km/h', '130 km/h'], [1], 'Auf Autobahnen gilt allgemein 120 km/h.');
  q('tempo', 'Was bedeutet «Geschwindigkeit den Umständen anpassen»?',
    ['Sicht-, Strassen-, Verkehrs- und Witterungsverhältnisse berücksichtigen', 'Immer genau die signalisierte Höchstgeschwindigkeit fahren', 'Innerhalb der überblickbaren Strecke anhalten können'], [0, 2],
    'Die Höchstgeschwindigkeit ist eine Obergrenze. Du musst immer innerhalb der überblickbaren Strecke anhalten können.');
  q('tempo', 'Auf einer schmalen Strasse ist das Kreuzen schwierig. Innerhalb welcher Strecke musst du anhalten können?',
    ['Innerhalb der halben überblickbaren Strecke', 'Innerhalb der ganzen überblickbaren Strecke genügt', 'Innerhalb von 100 m'], [0],
    'Wo das Kreuzen schwierig ist, musst du innerhalb der Hälfte der überblickbaren Strecke anhalten können, da auch der Gegenverkehr Platz zum Anhalten braucht.');
  q('tempo', 'Wie lang ist der Reaktionsweg bei 60 km/h (Faustregel, 1 Sekunde)?',
    ['12 m', '18 m', '36 m'], [1], 'Reaktionsweg = (km/h ÷ 10) × 3 = 6 × 3 = 18 m.');
  q('tempo', 'Wie lang ist der normale Bremsweg bei 60 km/h (Faustregel)?',
    ['18 m', '36 m', '60 m'], [1], 'Bremsweg = (km/h ÷ 10)² = 6² = 36 m.');
  q('tempo', 'Wie lang ist der Anhalteweg bei 50 km/h (Faustregel, normale Bremsung)?',
    ['25 m', '40 m', '55 m'], [1], 'Reaktionsweg 15 m + Bremsweg 25 m = 40 m.');
  q('tempo', 'Wie lang ist der Bremsweg bei 80 km/h und einer Gefahrenbremsung (Faustregel)?',
    ['32 m', '64 m', '24 m'], [0], 'Gefahrenbremsung: (km/h ÷ 10)² ÷ 2 = 64 ÷ 2 = 32 m.');
  q('tempo', 'Du verdoppelst deine Geschwindigkeit. Wie verändert sich der Bremsweg?',
    ['Er verdoppelt sich', 'Er vervierfacht sich', 'Er bleibt gleich'], [1],
    'Der Bremsweg wächst im Quadrat zur Geschwindigkeit: doppeltes Tempo = vierfacher Bremsweg.');
  q('tempo', 'Was verlängert den Bremsweg?',
    ['Nasse oder vereiste Fahrbahn', 'Abgefahrene Reifen', 'Eine helle Fahrzeugfarbe'], [0, 1],
    'Fahrbahnzustand, Reifen, Bremsen und Beladung beeinflussen den Bremsweg.');
  q('tempo', 'Was verlängert die Reaktionszeit?',
    ['Müdigkeit', 'Alkohol', 'Der Sicherheitsgurt'], [0, 1],
    'Müdigkeit, Alkohol, Drogen, Medikamente und Ablenkung verlängern die Reaktionszeit.');
  q('tempo', 'Personenwagen mit Wohnwagen (Gesamtgewicht des Anhängers höchstens 3,5 t): Wie schnell darfst du auf der Autobahn höchstens fahren?',
    ['80 km/h', '100 km/h', '120 km/h'], [1],
    'Leichte Motorwagen mit Anhänger dürfen auf Autobahnen und Autostrassen 100 km/h fahren, sofern das Gesamtgewicht des Anhängers 3,5 t nicht übersteigt (Art. 5 VRV).');
  q('tempo', 'Personenwagen mit Anhänger: Wie schnell darfst du ausserorts auf einer normalen Strasse höchstens fahren?',
    ['60 km/h', '80 km/h', '100 km/h'], [1], 'Ausserorts gilt für Gespanne 80 km/h.');
  q('tempo', 'Was gilt für Fahrzeuge mit Spikesreifen?',
    ['Höchstens 80 km/h', 'Autobahnen und Autostrassen dürfen nicht befahren werden', 'Sie sind das ganze Jahr erlaubt'], [0, 1],
    'Spikes: max. 80 km/h, nicht auf Autobahnen/Autostrassen, erlaubt vom 1. November bis 30. April.');
  q('tempo', 'Was gilt in dieser Zone (sofern nichts anderes signalisiert ist)?',
    ['Höchstgeschwindigkeit 30 km/h', 'Fussgänger haben überall Vortritt', 'In der Regel gilt der Rechtsvortritt'], [0, 2],
    'In Tempo-30-Zonen gilt in der Regel Rechtsvortritt. Fussgänger dürfen überall queren, haben aber keinen Vortritt.', '2.59.1');
  q('tempo', 'Was gilt in einer Begegnungszone?',
    ['Höchstgeschwindigkeit 20 km/h', 'Fussgänger haben Vortritt, dürfen Fahrzeuge aber nicht unnötig behindern', 'Parkieren ist überall erlaubt'], [0, 1],
    'In der Begegnungszone: max. 20 km/h, Fussgänger mit Vortritt. Parkieren nur an signalisierten oder markierten Stellen.');
  q('tempo', 'Welche Geschwindigkeit ist bei diesem Signal erlaubt?',
    ['Genau 60 km/h', 'Höchstens 60 km/h, aber den Verhältnissen angepasst', 'Mindestens 60 km/h'], [1],
    'Signalisierte Höchstgeschwindigkeiten sind Obergrenzen, die nur bei günstigen Verhältnissen gefahren werden dürfen.', '2.30');
  q('tempo', 'Was bedeutet dieses Signal?',
    ['Ab hier gilt wieder die allgemeine Höchstgeschwindigkeit', 'Ab hier gilt 60 km/h', 'Mindestgeschwindigkeit 60 km/h'], [0],
    'Ende der signalisierten Höchstgeschwindigkeit: danach gelten wieder die allgemeinen Höchstgeschwindigkeiten (z.B. 80 km/h ausserorts).', '2.53');

  // ---------------- Vortritt ----------------
  q('vortritt', 'Wer hat an einer Verzweigung ohne Signale und Markierungen Vortritt?',
    ['Wer von rechts kommt', 'Wer schneller fährt', 'Wer geradeaus fährt'], [0],
    'Ohne Signalisation gilt der Rechtsvortritt.');
  q('vortritt', 'Was musst du bei diesem Signal tun?',
    ['An der Haltelinie anhalten, auch wenn niemand kommt', 'Nur anhalten, wenn Verkehr kommt', 'Dem Verkehr auf der Querstrasse den Vortritt gewähren'], [0, 2],
    'Beim Stop ist Anhalten immer Pflicht, danach Vortritt gewähren.', '3.01');
  q('vortritt', 'Was bedeutet dieses Signal?',
    ['Dem Querverkehr Vortritt gewähren, anhalten nur wenn nötig', 'Immer anhalten', 'Hier gilt Rechtsvortritt'], [0],
    '«Kein Vortritt»: Vortritt gewähren, anhalten nur wenn nötig (Wartelinie).', '3.02');
  q('vortritt', 'Was bedeutet dieses Signal?',
    ['Ich fahre auf einer Hauptstrasse und habe an Verzweigungen Vortritt', 'Achtung Kreuzung mit Rechtsvortritt', 'Ende des Vortritts'], [0],
    'Signal «Hauptstrasse».', '3.03');
  q('vortritt', 'Was bedeutet dieses Signal?',
    ['Ende der Hauptstrasse, der Vortritt wird anders geregelt', 'Beginn der Hauptstrasse', 'Fahrverbot'], [0],
    '«Ende der Hauptstrasse»: An den folgenden Verzweigungen gilt wieder der Rechtsvortritt.', '3.04');
  q('vortritt', 'Du willst an einer Verzweigung links abbiegen. Ein Fahrzeug kommt dir entgegen und fährt geradeaus. Wer hat Vortritt?',
    ['Das entgegenkommende Fahrzeug', 'Ich, weil ich zuerst blinke', 'Wer zuerst bei der Verzweigung ist'], [0],
    'Linksabbiegende müssen dem Gegenverkehr den Vortritt lassen.');
  q('vortritt', 'Wer hat im Kreisverkehr (mit Signal «Kein Vortritt» bei der Einfahrt) Vortritt?',
    ['Die Fahrzeuge im Kreisel', 'Die Fahrzeuge, die von rechts in den Kreisel einfahren', 'Immer der grössere Fahrzeugtyp'], [0],
    'Wer im Kreisel fährt, hat Vortritt gegenüber den einfahrenden Fahrzeugen.');
  q('vortritt', 'Wie zeigst du im Kreisverkehr deine Richtung an?',
    ['Beim Verlassen des Kreisels rechts blinken', 'Beim Einfahren immer links blinken', 'Gar nicht, im Kreisel wird nie geblinkt'], [0],
    'Beim Einfahren wird nicht geblinkt. Beim Verlassen zeigst du die Richtungsänderung nach rechts an.');
  q('vortritt', 'Eine Strassenbahn kreuzt deinen Weg an einer Verzweigung ohne Signale. Wer hat Vortritt?',
    ['Die Strassenbahn', 'Ich, wenn ich von rechts komme', 'Wer zuerst da ist'], [0],
    'Schienenfahrzeuge haben grundsätzlich Vortritt, auch wenn sie von links kommen.');
  q('vortritt', 'Ein Linienbus will innerorts von einer gekennzeichneten Haltestelle wegfahren. Was tust du?',
    ['Verlangsamen und nötigenfalls anhalten, um ihm das Wegfahren zu ermöglichen', 'Beschleunigen und noch vorbeifahren', 'Hupen, damit der Bus wartet'], [0],
    'Innerorts musst du Linienbussen das Wegfahren von gekennzeichneten Haltestellen ermöglichen.');
  q('vortritt', 'Ein Fahrzeug mit Blaulicht und Wechselklanghorn nähert sich. Was tust du?',
    ['Ihm freie Bahn verschaffen, nötigenfalls anhalten', 'Normal weiterfahren', 'Sofort mitten auf der Fahrbahn voll bremsen'], [0],
    'Einsatzfahrzeugen mit Blaulicht und Wechselklanghorn muss sofort freie Bahn verschafft werden, ohne andere zu gefährden.');
  q('vortritt', 'Du fährst aus einem Parkplatz bzw. einer Garageausfahrt über das Trottoir auf die Strasse. Wer hat Vortritt?',
    ['Der Verkehr auf der Strasse', 'Fussgänger auf dem Trottoir', 'Ich, wenn die anderen von links kommen'], [0, 1],
    'Wer aus Parkplätzen, Garagen oder Hofausfahrten fährt, hat keinen Vortritt, auch nicht gegenüber Fussgängern auf dem Trottoir.');
  q('vortritt', 'Das Lichtsignal zeigt dir Grün, der Polizist an der Kreuzung gibt dir aber das Zeichen «Halt». Was tust du?',
    ['Anhalten, die Weisung der Polizei geht vor', 'Fahren, weil Grün gilt', 'Hupen und vorsichtig fahren'], [0],
    'Weisungen der Polizei gehen Lichtsignalen, Signalen und Regeln vor.');
  q('vortritt', 'Ein Fussgänger wartet am Fussgängerstreifen (ohne Lichtsignal) und will ersichtlich die Strasse überqueren. Was tust du?',
    ['Anhalten und ihn überqueren lassen', 'Weiterfahren, er ist noch nicht auf dem Streifen', 'Hupen, damit er wartet'], [0],
    'Fussgänger haben Vortritt, wenn sie auf dem Streifen sind oder davor warten und ersichtlich queren wollen.');
  q('vortritt', 'Was kündigt dieses Signal an?',
    ['Eine Verzweigung, an der ich Vortritt habe', 'Eine Verzweigung mit Rechtsvortritt', 'Eine Kreuzung mit Stop'], [0],
    '«Verzweigung mit Strasse ohne Vortritt»: Die Seitenstrassen haben keinen Vortritt, du hast Vortritt.', '3.05');
  q('vortritt', 'Was kündigt dieses Signal an?',
    ['Eine Verzweigung mit Rechtsvortritt', 'Einen Bahnübergang', 'Eine Verzweigung, an der ich Vortritt habe'], [0],
    'An der angekündigten Verzweigung gilt der Rechtsvortritt.', '3.06');
  q('vortritt', 'Auf einer schmalen Bergstrasse ist das Kreuzen nicht möglich. Wer muss grundsätzlich zurückfahren (bei Fahrzeugen gleicher Art)?',
    ['Das talwärts fahrende Fahrzeug', 'Das bergwärts fahrende Fahrzeug', 'Immer das Fahrzeug, das von rechts kommt'], [0],
    'Grundsätzlich muss das talwärts fahrende Fahrzeug zurückfahren, ausser das bergwärts fahrende ist näher bei einer Ausweichstelle.');
  q('vortritt', 'Was hat den höchsten Rang?',
    ['Weisungen der Polizei', 'Lichtsignale', 'Signale und Markierungen'], [0],
    'Rangordnung: Polizei → Lichtsignale → Signale/Markierungen → allgemeine Regeln.');
  q('vortritt', 'Was bedeutet dieses Signal vor einer Verengung?',
    ['Ich muss dem Gegenverkehr den Vortritt lassen', 'Ich habe Vortritt vor dem Gegenverkehr', 'Einbahnverkehr in beide Richtungen'], [0],
    '«Dem Gegenverkehr Vortritt lassen»: Wer in Richtung des roten Pfeils fährt, wartet. Am anderen Ende steht «Vortritt vor dem Gegenverkehr».', '3.09');

  // ---------------- Signale, Markierungen, Lichtsignale ----------------
  q('signale', 'Das Lichtsignal wechselt von Grün auf Gelb. Was tust du?',
    ['Anhalten, wenn das noch sicher möglich ist', 'Beschleunigen, um noch durchzukommen', 'Immer sofort voll bremsen, egal wie nahe ich bin'], [0],
    'Gelb bedeutet Halt, sofern das Anhalten noch sicher möglich ist.');
  q('signale', 'Was bedeutet Rot und Gelb gleichzeitig?',
    ['Halt, gleich wird es grün', 'Fahren erlaubt', 'Lichtsignal defekt, Rechtsvortritt'], [0],
    'Rot + Gelb: Es wird gleich grün, du darfst aber noch nicht losfahren.');
  q('signale', 'Was bedeutet ein gelbes Blinklicht?',
    ['Besondere Vorsicht', 'Halt', 'Ende der Lichtsignalanlage, freie Fahrt ohne Vorsicht'], [0],
    'Gelbes Blinklicht mahnt zu besonderer Vorsicht.');
  q('signale', 'An einem Bahnübergang blinkt ein rotes Licht. Was tust du?',
    ['Anhalten', 'Vorsichtig weiterfahren, wenn kein Zug zu sehen ist', 'Schnell überqueren'], [0],
    'Rotes Blinklicht bedeutet Halt.');
  q('signale', 'Welche Farbe haben Wegweiser zur Autobahn in der Schweiz?',
    ['Grün', 'Blau', 'Weiss'], [0],
    'Grün = Autobahn/Autostrasse, Blau = Hauptstrasse, Weiss = Nebenstrasse.');
  q('signale', 'Welche Farbe haben Wegweiser auf Hauptstrassen?',
    ['Grün', 'Blau', 'Weiss'], [1],
    'Grün = Autobahn/Autostrasse, Blau = Hauptstrasse, Weiss = Nebenstrasse.');
  q('signale', 'Was bedeutet diese blaue Ortstafel?',
    ['Beginn einer Ortschaft an einer Hauptstrasse', 'Beginn der Autobahn', 'Parkplatz'], [0],
    'Blaue Ortstafeln stehen an Hauptstrassen, weisse an Nebenstrassen.', '4.27');
  q('signale', 'Darfst du eine ununterbrochene weisse Längslinie (Sicherheitslinie) überfahren?',
    ['Nein', 'Ja, zum Überholen eines Velos', 'Ja, wenn kein Gegenverkehr kommt'], [0],
    'Sicherheitslinien dürfen weder überfahren noch überquert werden.');
  q('signale', 'Eine Sicherheitslinie und eine Leitlinie verlaufen nebeneinander. Was gilt?',
    ['Von der Seite der Leitlinie her darf man die Doppellinie überfahren', 'Von der Seite der Sicherheitslinie her darf man sie überfahren', 'Niemand darf sie überfahren'], [0],
    'Nur wer auf der Seite der unterbrochenen Leitlinie fährt, darf überfahren.');
  q('signale', 'Was gilt für schraffierte Sperrflächen?',
    ['Sie dürfen nicht befahren werden', 'Sie dürfen zum Parkieren benützt werden', 'Sie dürfen zum Überholen befahren werden'], [0],
    'Sperrflächen dürfen nicht befahren werden.');
  q('signale', 'Welche Aussagen zu Quermarkierungen sind richtig?',
    ['Die ununterbrochene Haltelinie gehört zum Signal «Stop»', 'Die Wartelinie (Reihe weisser Dreiecke) gehört zum Signal «Kein Vortritt»', 'Die Wartelinie verpflichtet immer zum Anhalten'], [0, 1],
    'An der Haltelinie (Stop) muss man immer anhalten, an der Wartelinie nur wenn nötig.');
  q('signale', 'Welche Farbe haben Fussgängerstreifen in der Schweiz?',
    ['Gelb', 'Weiss', 'Rot'], [0], 'In der Schweiz sind Fussgängerstreifen gelb.');
  q('signale', 'Was bedeutet eine gelbe ununterbrochene Linie am Fahrbahnrand?',
    ['Halten verboten', 'Parkieren erlaubt', 'Velostreifen'], [0],
    'Gelbe ununterbrochene Linie am Fahrbahnrand = Halten verboten. Gelbe Linie mit Kreuzen = Parkieren verboten.', '6.25');
  q('signale', 'Was bedeutet diese gelbe Markierung mit Kreuzen am Fahrbahnrand?',
    ['Parkieren verboten', 'Halten verboten', 'Parkieren nur mit Parkscheibe'], [0],
    'Parkverbotslinie (gelb, durchbrochen durch Kreuze): Parkieren verboten, kurzes Halten ist erlaubt.', '6.22');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Einfahrt verboten', 'Allgemeines Fahrverbot in beiden Richtungen', 'Halten verboten'], [0],
    'Einfahrt verboten, z.B. am Ende einer Einbahnstrasse.', '2.02');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Allgemeines Fahrverbot in beiden Richtungen', 'Einfahrt verboten', 'Ende aller Verbote'], [0],
    'Verbot für alle Fahrzeuge (auch Velos) in beiden Richtungen.', '2.01');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Mehrspurige fahrende Motorfahrzeuge dürfen nicht überholt werden', 'Überholen erlaubt, wenn die Strasse übersichtlich ist', 'Gilt nur für Lastwagen'], [0],
    '«Überholen verboten»: Keine mehrspurigen Motorfahrzeuge und Strassenbahnen überholen. Erlaubt bleibt z.B. das Überholen von Velos, Motorrädern und Traktoren (bis 30 km/h).', '2.44');
  q('signale', 'Was ist bei diesem Signal erlaubt?',
    ['Kurzes Halten zum Ein- und Aussteigenlassen', 'Parkieren für höchstens 1 Stunde', 'Nichts, auch Halten ist verboten'], [0],
    '«Parkieren verboten»: Halten (Ein-/Aussteigenlassen, Güterumschlag) ist erlaubt.', '2.50');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Halten verboten', 'Parkieren verboten, Halten erlaubt', 'Durchfahrt verboten'], [0],
    '«Halten verboten»: kein freiwilliges Halten. Verkehrsbedingtes Anhalten bleibt erlaubt.', '2.49');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Einbahnstrasse', 'Vorgeschriebene Fahrtrichtung geradeaus', 'Autobahn'], [0],
    'Blaues quadratisches Hinweissignal mit Pfeil = Einbahnstrasse.', '4.08');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Vorgeschriebene Fahrtrichtung geradeaus', 'Einbahnstrasse', 'Vortritt vor dem Gegenverkehr'], [0],
    'Rundes blaues Gebotssignal: nur geradeaus weiterfahren.', '2.36');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Sackgasse', 'Parkplatz', 'Einfahrt verboten'], [0], 'Signal «Sackgasse»: keine Durchfahrt.', '4.09');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Hindernis rechts umfahren', 'Abbiegen nach rechts verboten', 'Einbahnstrasse nach rechts'], [0],
    'Das Hindernis muss rechts umfahren werden.', '2.34');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Kreisverkehrsplatz, im Gegenuhrzeigersinn fahren', 'Wendestelle', 'Umleitung'], [0],
    'Im Kreisverkehr wird im Gegenuhrzeigersinn gefahren.', '2.41.1');
  q('signale', 'Was kündigt dieses Signal an?',
    ['Eine Lichtsignalanlage', 'Einen Bahnübergang', 'Eine Baustelle'], [0], 'Gefahrensignal «Lichtsignale».', '1.27');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Andere Gefahren', 'Achtung Fussgänger', 'Halt'], [0],
    'Warnt vor Gefahren ohne eigenes Signal, oft mit Zusatztafel.', '1.30');
  q('signale', 'Was kündigt dieses Signal an?',
    ['Gegenverkehr', 'Einbahnstrasse', 'Zweispurige Fahrbahn in meiner Richtung'], [0],
    'Ab hier ist mit Gegenverkehr zu rechnen.', '1.26');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Bahnübergang', 'Kreuzung mit Rechtsvortritt', 'Halten verboten'], [0],
    'Andreaskreuz: unmittelbar vor einem Bahnübergang. Der Zug hat immer Vortritt.', '3.22');
  q('signale', 'Was bedeuten blau markierte Parkfelder?',
    ['Blaue Zone: Parkscheibe zu den geltenden Zeiten nötig', 'Nur für Menschen mit Behinderung', 'Gratis und unbeschränkt parkieren'], [0],
    'Blaue Felder gehören zur Blauen Zone.');
  q('signale', 'Was bedeuten gelb markierte Parkfelder?',
    ['Sie sind für bestimmte Berechtigte reserviert', 'Sie gehören zur Blauen Zone', 'Hier darf jeder unbeschränkt parkieren'], [0],
    'Gelbe Felder sind reserviert (z.B. privat, Taxi), Zusatzangaben beachten.');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Beginn der Autobahn', 'Autobahnende', 'Brücke'], [0], 'Grünes Hinweissignal «Autobahn».', '4.01');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Parkieren gestattet', 'Polizei', 'Pannenstreifen'], [0], 'Signal «Parkieren gestattet».', '4.17');
  q('signale', 'Wann dürfen Velofahrende bei Rot rechts abbiegen?',
    ['Nur wo dies mit einer Zusatztafel ausdrücklich erlaubt ist', 'Immer', 'Nie, ohne Ausnahme'], [0],
    'Seit 2021 kann Rechtsabbiegen bei Rot für Velos mit einer Zusatztafel erlaubt werden.');

  // ---------------- Überholen, Abstand, Fahrstreifen ----------------
  q('ueberholen', 'Wo ist Überholen verboten?',
    ['Vor Kuppen und in unübersichtlichen Kurven', 'Vor Bahnübergängen ohne Schranken', 'Auf übersichtlichen, geraden Strecken ohne Gegenverkehr'], [0, 1],
    'Überholen ist verboten, wo die Sicht fehlt: vor Kuppen, in unübersichtlichen Kurven und vor Bahnübergängen ohne Schranken.');
  q('ueberholen', 'Was gilt seit 2021 auf Autobahnen mit mehreren Fahrstreifen?',
    ['Im Kolonnenverkehr ist das Rechtsvorbeifahren erlaubt', 'Rechtsüberholen durch Ausschwenken und Wiedereinbiegen bleibt verboten', 'Der Pannenstreifen darf zum Überholen benützt werden'], [0, 1],
    'Rechtsvorbeifahren in Kolonnen ist erlaubt, aktives Rechtsüberholen (Spurwechsel) bleibt verboten.');
  q('ueberholen', 'Ein Fahrzeug vor dir hat zum Linksabbiegen eingespurt und blinkt links. Darfst du es rechts überholen?',
    ['Ja, wenn genügend Platz vorhanden ist und niemand gefährdet wird', 'Nein, rechts überholen ist immer verboten', 'Nur innerorts mit Hupen'], [0],
    'Fahrzeuge, die zum Linksabbiegen eingespurt haben, dürfen rechts überholt werden.');
  q('ueberholen', 'Wie überholt man eine fahrende Strassenbahn grundsätzlich?',
    ['Rechts', 'Links', 'Gar nicht'], [0], 'Strassenbahnen werden grundsätzlich rechts überholt.');
  q('ueberholen', 'Du wirst überholt. Was darfst du nicht tun?',
    ['Die Geschwindigkeit erhöhen', 'Nach links ausschwenken', 'Weiterhin rechts fahren'], [0, 1],
    'Wer überholt wird, darf nicht beschleunigen und den Überholenden nicht behindern.');
  q('ueberholen', 'Welcher Mindestabstand zum vorderen Fahrzeug wird bei guten Verhältnissen empfohlen?',
    ['2 Sekunden', '0,5 Sekunden', 'Eine Wagenlänge'], [0],
    '2-Sekunden-Regel; bei Nässe, schlechter Sicht oder Glätte deutlich mehr.');
  q('ueberholen', 'Ein Fahrstreifen endet wegen einer Baustelle. Was gilt?',
    ['Reissverschlussprinzip: Die Fahrzeuge fügen sich abwechselnd ein', 'Fahrzeuge auf dem endenden Streifen haben Vortritt', 'Fahrzeuge auf dem durchgehenden Streifen müssen das abwechselnde Einfügen ermöglichen'], [0, 2],
    'Seit 2021 ist das Reissverschlussprinzip Pflicht.');
  q('ueberholen', 'Was gilt beim Überholen von Velofahrenden?',
    ['Genügend seitlichen Abstand halten', 'Vorher hupen ist Pflicht', 'Damit rechnen, dass sie Hindernissen ausweichen'], [0, 2],
    'Velofahrende brauchen Platz, sie weichen Schlaglöchern, Gullys oder Türen aus.');
  q('ueberholen', 'Wo spurst du vor dem Linksabbiegen auf einer Strasse mit Gegenverkehr ein?',
    ['Gegen die Strassenmitte', 'Am rechten Fahrbahnrand', 'Auf dem Trottoir'], [0],
    'Zum Linksabbiegen rechtzeitig gegen die Strassenmitte einspuren (in Einbahnstrassen an den linken Rand).');
  q('ueberholen', 'Welche Voraussetzungen müssen beim Überholen erfüllt sein?',
    ['Genügend Raum und Sicht', 'Niemand darf gefährdet oder behindert werden', 'Das überholte Fahrzeug muss mindestens 20 km/h langsamer sein'], [0, 1],
    'Überholen ist nur erlaubt, wenn der nötige Raum übersichtlich und frei ist und niemand gefährdet wird.');

  // ---------------- Halten & Parkieren ----------------
  q('parkieren', 'Was versteht man unter «Halten»?',
    ['Freiwilliges Anhalten zum Ein- oder Aussteigenlassen von Personen oder zum Güterumschlag', 'Abstellen des Fahrzeugs für längere Zeit', 'Anhalten vor einem Rotlicht'], [0],
    'Anhalten vor Rotlicht oder im Stau ist verkehrsbedingtes Anhalten, kein Halten.');
  q('parkieren', 'Wie nahe vor einem Fussgängerstreifen ist das Halten verboten (wenn keine Halteverbotslinie markiert ist)?',
    ['Näher als 5 m', 'Näher als 2 m', 'Näher als 20 m'], [0],
    'Auf Fussgängerstreifen und, ohne Markierung, näher als 5 m davor ist das Halten verboten.');
  q('parkieren', 'Wie nahe vor und nach einer Verzweigung (gemessen ab der Querfahrbahn) ist sogar das Halten verboten?',
    ['Näher als 5 m', 'Näher als 1 m', 'Näher als 50 m'], [0],
    'Auf Verzweigungen sowie näher als 5 m vor und nach der Querfahrbahn ist das freiwillige Halten und damit auch das Parkieren verboten (Art. 18 VRV).');
  q('parkieren', 'Was gilt näher als 10 m vor und nach einer Haltestellentafel des öffentlichen Verkehrs?',
    ['Halten nur zum Ein- und Aussteigenlassen von Personen', 'Parkieren ist erlaubt', 'Güterumschlag ist erlaubt'], [0],
    'Im Bereich von 10 m vor und nach Haltestellentafeln darf man nur zum Ein- und Aussteigenlassen von Personen halten.');
  q('parkieren', 'Wo ist das Parkieren verboten?',
    ['Auf Hauptstrassen ausserorts', 'Vor einer fremden Garageneinfahrt', 'Auf signalisierten Parkplätzen'], [0, 1],
    'Auf Hauptstrassen ausserorts und vor fremden Ein- und Ausfahrten darf nicht parkiert werden.');
  q('parkieren', 'Wo ist das Halten verboten?',
    ['Auf Bahnübergängen', 'In unübersichtlichen Kurven', 'Auf einem markierten weissen Parkfeld'], [0, 1],
    'Auf Bahnübergängen und an unübersichtlichen Stellen ist das Halten verboten.');
  q('parkieren', 'Darfst du auf dem Trottoir parkieren?',
    ['Nur wo es durch Signale oder Markierungen ausdrücklich erlaubt ist', 'Ja, wenn noch 1,5 m Platz für Fussgänger bleibt', 'Ja, für höchstens 15 Minuten'], [0],
    'Parkieren auf dem Trottoir ist nur erlaubt, wo es signalisiert oder markiert ist.');
  q('parkieren', 'Wie lange darfst du in der Blauen Zone (ohne Zusatztafel) an Werktagen tagsüber parkieren?',
    ['30 Minuten', '1 Stunde', '2 Stunden'], [1],
    'In der Blauen Zone darf man ohne Zusatztafel 1 Stunde mit Parkscheibe parkieren.');
  q('parkieren', 'Wie stellst du die Parkscheibe ein?',
    ['Auf den nächsten Halbstunden- bzw. Stundenstrich nach der Ankunft', 'Auf die genaue Ankunftszeit', 'Auf die Zeit, zu der ich wegfahren will'], [0],
    'Die Scheibe wird auf den nächsten Strich nach der Ankunft gestellt. Nachstellen ist verboten.');
  q('parkieren', 'Brauchst du an einem Sonntag in der Blauen Zone eine Parkscheibe (ohne Zusatztafel)?',
    ['Nein', 'Ja', 'Nur am Vormittag'], [0],
    'An Sonn- und allgemeinen Feiertagen gilt die Parkscheibenpflicht nur, wenn es eine Zusatztafel vorschreibt.');
  q('parkieren', 'Du parkierst in einem steilen Gefälle. Was tust du?',
    ['Handbremse anziehen und einen Gang einlegen', 'Räder gegen den Randstein einschlagen', 'Motor laufen lassen'], [0, 1],
    'Das Fahrzeug muss gegen Wegrollen gesichert werden.');
  q('parkieren', 'Auf welcher Seite hältst und parkierst du grundsätzlich auf einer Strasse mit Gegenverkehr?',
    ['Auf der rechten Seite in Fahrtrichtung', 'Auf der linken Seite, wenn dort mehr Platz ist', 'In der Fahrbahnmitte'], [0],
    'Grundsätzlich wird am rechten Fahrbahnrand gehalten und parkiert.');
  q('parkieren', 'Ist Halten auf der Autobahn erlaubt?',
    ['Nein, ausser für einen Nothalt oder auf signalisierten Parkplätzen', 'Ja, auf dem Pannenstreifen für kurze Telefonate', 'Ja, für höchstens 3 Minuten'], [0],
    'Pannenstreifen und Abstellplätze nur für Nothalte; sonst nur auf signalisierten Parkplätzen halten (Art. 36 VRV).');

  // ---------------- Autobahn ----------------
  q('autobahn', 'Wie lange ist die Autobahnvignette gültig?',
    ['Vom 1. Dezember des Vorjahres bis zum 31. Januar des Folgejahres', 'Genau 12 Monate ab Kauf', 'Vom 1. Januar bis 31. Dezember'], [0],
    'Eine Vignette (z.B. 2027) gilt vom 1.12.2026 bis 31.1.2028.');
  q('autobahn', 'Wie fährst du korrekt auf die Autobahn ein?',
    ['Auf dem Einfahrtsstreifen beschleunigen und dem Verkehr auf der Autobahn den Vortritt lassen', 'Direkt auf den Überholstreifen wechseln', 'Ich habe Vortritt, weil ich von rechts komme'], [0],
    'Der Verkehr auf der Autobahn hat Vortritt. Auf dem Einfahrtsstreifen auf die passende Geschwindigkeit beschleunigen.');
  q('autobahn', 'Wofür darf der Pannenstreifen benützt werden?',
    ['Bei einer Panne oder in einem Notfall', 'Zum Telefonieren', 'Zum Überholen im Stau'], [0],
    'Der Pannenstreifen ist nur für Pannen und Notfälle da (oder wenn er signalisiert freigegeben ist).');
  q('autobahn', 'Wo bildest du auf einer Autobahn mit zwei Fahrstreifen in deiner Richtung die Rettungsgasse?',
    ['Zwischen dem linken und dem rechten Fahrstreifen', 'Auf dem Pannenstreifen', 'Links neben dem linken Fahrstreifen'], [0],
    'Die Rettungsgasse liegt zwischen dem äussersten linken und dem rechts daneben liegenden Fahrstreifen.');
  q('autobahn', 'Wann musst du eine Rettungsgasse bilden?',
    ['Sobald die Fahrzeuge nur noch im Schritttempo fahren oder stillstehen', 'Erst wenn ein Einsatzfahrzeug hinter mir ist', 'Nur wenn die Polizei es anordnet'], [0],
    'Auf Autobahnen und Autostrassen mit mindestens zwei Fahrstreifen pro Richtung: Rettungsgasse bilden, sobald Schritttempo oder Stillstand herrscht, nicht erst beim Herannahen des Einsatzfahrzeugs (Art. 36 Abs. 7 VRV).');
  q('autobahn', 'Du hast deine Ausfahrt verpasst. Was tust du?',
    ['Bis zur nächsten Ausfahrt weiterfahren', 'Auf dem Pannenstreifen zurücksetzen', 'Über den Mittelstreifen wenden'], [0],
    'Wenden und Rückwärtsfahren sind auf der Autobahn verboten.');
  q('autobahn', 'Im Radio wird ein Falschfahrer auf deiner Autobahn gemeldet. Was tust du?',
    ['Rechts fahren und nicht überholen', 'Tempo reduzieren und Abstand vergrössern', 'Auf dem Überholstreifen schneller fahren, um ihm zu entkommen'], [0, 1],
    'Rechts fahren, nicht überholen, Geschwindigkeit reduzieren, Abstand vergrössern.');
  q('autobahn', 'Du hast auf der Autobahn eine Panne. Was ist richtig?',
    ['Warnblinklicht einschalten und alle Personen hinter die Leitplanke bringen', 'Pannensignal mindestens 100 m hinter dem Fahrzeug aufstellen', 'Im Fahrzeug sitzen bleiben und warten'], [0, 1],
    'Im Fahrzeug zu bleiben ist gefährlich. Personen gehören hinter die Leitplanke.');
  q('autobahn', 'Welchen Fahrstreifen benützt du auf der Autobahn grundsätzlich?',
    ['Den rechten', 'Den linken', 'Den mittleren, wenn es drei gibt'], [0],
    'Grundsätzlich rechts fahren; die linken Fahrstreifen dienen zum Überholen.');
  q('autobahn', 'Wie verlässt du die Autobahn richtig?',
    ['Frühzeitig auf den Verzögerungsstreifen wechseln und erst dort abbremsen', 'Schon auf der Autobahn stark abbremsen', 'Im letzten Moment über die Sperrfläche wechseln'], [0],
    'Abbremsen erst auf dem Verzögerungsstreifen, Sperrflächen nicht befahren.');
  q('autobahn', 'Was kostet die Autobahnvignette für Personenwagen?',
    ['CHF 40', 'CHF 100', 'CHF 25'], [0], 'Die Vignette kostet CHF 40 (Klebe- oder E-Vignette).');

  // ---------------- Alkohol, Drogen ----------------
  q('alkohol', 'Ab welchem Blutalkoholwert gilt man als fahrunfähig (Normalfall, kein Alkoholverbot)?',
    ['0,1 ‰', '0,5 ‰', '0,8 ‰'], [1], 'Ab 0,5 ‰ gilt man als angetrunken bzw. fahrunfähig.');
  q('alkohol', 'Ab welchem Blutalkoholwert liegt eine qualifizierte Konzentration (schwere Widerhandlung) vor?',
    ['0,5 ‰', '0,8 ‰', '1,5 ‰'], [1], 'Ab 0,8 ‰ (Atem 0,4 mg/l): schwere Widerhandlung.');
  q('alkohol', 'Für wen gilt das Alkoholverbot (Grenzwert 0,1 ‰)?',
    ['Für Neulenkende mit Führerausweis auf Probe', 'Für Lernfahrende', 'Für alle Personen über 70 Jahre'], [0, 1],
    'Das Alkoholverbot gilt u.a. für Lernfahrende, Neulenkende, Begleitpersonen, Fahrlehrer und Berufschauffeure.');
  q('alkohol', 'Welcher Atemalkoholwert entspricht 0,5 ‰ Blutalkohol?',
    ['0,25 mg/l', '0,5 mg/l', '0,1 mg/l'], [0], '0,25 mg/l Atemalkohol entspricht 0,5 ‰, 0,4 mg/l entspricht 0,8 ‰.');
  q('alkohol', 'Was hilft, den Alkohol im Blut schneller abzubauen?',
    ['Nichts, nur Zeit', 'Starker Kaffee', 'Eine kalte Dusche'], [0], 'Alkohol wird nur über die Zeit abgebaut (grob 0,1 ‰ pro Stunde).');
  q('alkohol', 'Darfst du nach Cannabiskonsum fahren, wenn du dich fit fühlst?',
    ['Nein, für THC gilt Nulltoleranz', 'Ja, wenn ich mich fit fühle', 'Ja, nach 1 Stunde'], [0],
    'Für THC, Kokain, Heroin, Morphin und Amphetamine gilt Nulltoleranz.');
  q('alkohol', 'Du nimmst ein Medikament. Was tust du vor dem Fahren?',
    ['Packungsbeilage lesen und im Zweifel Arzt oder Apotheke fragen', 'Nichts, Medikamente sind unproblematisch', 'Darauf achten, ob es die Fahrfähigkeit beeinträchtigen kann'], [0, 2],
    'Viele Medikamente (z.B. Schlaf- und Beruhigungsmittel) können die Fahrfähigkeit beeinträchtigen.');
  q('alkohol', 'Du wirst während der Fahrt müde. Was hilft wirklich?',
    ['Eine Pause einlegen, z.B. ein Kurzschlaf', 'Lautere Musik', 'Das Fenster öffnen und weiterfahren'], [0],
    'Musik oder frische Luft helfen nur kurz. Nur eine Pause hilft.');
  q('alkohol', 'Welche Wirkungen hat Alkohol?',
    ['Erhöhte Risikobereitschaft', 'Verlängerte Reaktionszeit', 'Bessere Nachtsicht'], [0, 1],
    'Alkohol verschlechtert Sehen und Reaktion und macht risikofreudiger.');
  q('alkohol', 'Du hast bis spät in die Nacht getrunken. Was gilt am nächsten Morgen?',
    ['Es kann noch Restalkohol im Blut sein', 'Nach dem Schlafen ist der Alkohol immer abgebaut', 'Ein reichhaltiges Frühstück baut den Alkohol ab'], [0],
    'Restalkohol am Morgen ist eine häufige Ursache für Ausweisentzüge.');

  // ---------------- Licht, Wetter, Winter ----------------
  q('licht', 'Mit welchem Licht fährst du am Tag bei guter Sicht?',
    ['Mit Tagfahrlicht oder Abblendlicht', 'Ohne Licht', 'Mit Nebelschlussleuchte'], [0], 'Seit 2014 gilt in der Schweiz Lichtpflicht am Tag.');
  q('licht', 'Wann musst du das Fernlicht abblenden?',
    ['Beim Kreuzen mit anderen Verkehrsteilnehmenden', 'Beim Hinterherfahren in kurzem Abstand', 'Nie, Fernlicht ist nachts immer Pflicht'], [0, 1],
    'Fernlicht darf niemanden blenden.');
  q('licht', 'Wann darfst du die Nebelschlussleuchte einschalten?',
    ['Wenn die Sicht wegen Nebel, Schneetreiben oder starkem Regen erheblich eingeschränkt ist', 'Immer, sobald es regnet', 'Nachts auf der Autobahn'], [0],
    'Nebellichter und Nebelschlusslicht nur bei erheblich eingeschränkter Sicht wegen Nebel, Schneetreiben oder starkem Regen (Art. 30 VRV). Sonst blenden sie.');
  q('licht', 'Welches Licht brauchst du im Tunnel?',
    ['Abblendlicht', 'Tagfahrlicht genügt', 'Fernlicht'], [0],
    'In Tunnels ist Abblendlicht nötig, weil beim Tagfahrlicht die Rücklichter oft nicht leuchten.');
  q('licht', 'Du wirst nachts vom Gegenverkehr geblendet. Was tust du?',
    ['Blick an den rechten Fahrbahnrand richten', 'Tempo reduzieren', 'Selbst mit Fernlicht zurückblenden'], [0, 1],
    'Nicht in die Lichtquelle schauen, langsamer fahren.');
  q('licht', 'Du gerätst ins Aquaplaning. Was tust du?',
    ['Gas wegnehmen, auskuppeln und das Lenkrad ruhig halten', 'Stark bremsen und gegenlenken', 'Beschleunigen'], [0],
    'Bremsen und hektisches Lenken können das Fahrzeug ausbrechen lassen.');
  q('licht', 'Gibt es in der Schweiz eine generelle Winterreifenpflicht?',
    ['Nein, aber das Fahrzeug muss den Verhältnissen entsprechend ausgerüstet sein', 'Ja, vom 1. Oktober bis 31. März', 'Ja, vom 1. November bis 30. April'], [0],
    'Keine generelle Pflicht, aber mit ungeeigneten Reifen riskierst du Bussen und eine Mitschuld bei Unfällen.');
  q('licht', 'Wie gross muss die Profiltiefe der Reifen mindestens sein?',
    ['1,6 mm', '0,8 mm', '3 mm'], [0], 'Gesetzliches Minimum: 1,6 mm. Für Winterreifen werden mindestens 4 mm empfohlen.');
  q('licht', 'Was tust du vor der Fahrt im Winter?',
    ['Alle Scheiben vollständig von Schnee und Eis befreien', 'Schnee vom Dach entfernen', 'Nur ein Guckloch in die Frontscheibe kratzen'], [0, 1],
    'Rundum freie Sicht ist Pflicht, und Schnee vom Dach kann andere gefährden.');
  q('licht', 'Wo musst du im Winter besonders mit Glatteis rechnen?',
    ['Auf Brücken', 'An schattigen Stellen und in Waldschneisen', 'In beheizten Tunnels'], [0, 1],
    'Brücken und schattige Stellen vereisen zuerst.');
  q('licht', 'Du hast ein Reh angefahren, es ist in den Wald geflüchtet. Was tust du?',
    ['Sofort die Polizei benachrichtigen', 'Weiterfahren, das Tier ist ja weg', 'Den Unfall erst am nächsten Tag melden'], [0],
    'Wildunfälle müssen immer sofort gemeldet werden, damit das verletzte Tier gesucht werden kann.');
  q('licht', 'Wo sind Schneeketten obligatorisch?',
    ['Wo ein Signal sie vorschreibt', 'Überall ab dem 1. Dezember', 'Auf allen Autobahnen bei Schneefall'], [0],
    'Schneeketten sind dort Pflicht, wo sie signalisiert sind.');

  // ---------------- Fahrzeug ----------------
  q('fahrzeug', 'Welche Ausweise musst du beim Autofahren mitführen?',
    ['Führerausweis', 'Fahrzeugausweis', 'Kaufvertrag des Fahrzeugs'], [0, 1],
    'Führer- und Fahrzeugausweis müssen immer mitgeführt werden.');
  q('fahrzeug', 'Was muss im Auto obligatorisch mitgeführt werden?',
    ['Ein Pannensignal (Warndreieck)', 'Eine Warnweste', 'Ein Feuerlöscher'], [0],
    'Das Pannensignal ist Pflicht. Die Warnweste ist in der Schweiz empfohlen, aber nicht vorgeschrieben.');
  q('fahrzeug', 'Wie muss Ladung gesichert sein?',
    ['So, dass niemand gefährdet wird und nichts herunterfallen kann', 'Nur auf der Autobahn', 'Gar nicht, wenn sie schwer ist'], [0],
    'Auch bei einer Vollbremsung darf die Ladung nicht verrutschen oder herunterfallen.');
  q('fahrzeug', 'Während der Fahrt leuchtet die rote Öldruck-Warnleuchte auf. Was tust du?',
    ['Sobald es sicher möglich ist anhalten und die Ursache abklären', 'Weiterfahren bis zum nächsten Service', 'Beschleunigen, damit der Druck steigt'], [0],
    'Rote Warnleuchten bedeuten eine ernste Störung.');
  q('fahrzeug', 'Wie stellst du die Kopfstütze richtig ein?',
    ['Oberkante etwa auf Höhe des Scheitels', 'So tief wie möglich', 'Sie muss den Nacken nicht stützen'], [0],
    'Eine richtig eingestellte Kopfstütze schützt bei Auffahrunfällen vor Schleudertrauma.');
  q('fahrzeug', 'Wann prüfst du den Reifendruck am besten?',
    ['Bei kalten Reifen', 'Nach einer langen Autobahnfahrt', 'Nie, das macht die Garage'], [0],
    'Warme Reifen zeigen einen höheren Druck an.');
  q('fahrzeug', 'Dein Auto ist schwer beladen. Was ändert sich?',
    ['Der Bremsweg wird länger', 'Das Fahrverhalten verändert sich, z.B. in Kurven', 'Der Bremsweg wird kürzer'], [0, 1],
    'Mehr Gewicht verlängert den Bremsweg. Evtl. Reifendruck und Scheinwerfer anpassen.');
  q('fahrzeug', 'Was gehört zur Betriebssicherheit des Fahrzeugs?',
    ['Funktionierende Bremsen und Beleuchtung', 'Reifen mit genügend Profil', 'Ein voller Tank'], [0, 1],
    'Das Fahrzeug muss betriebssicher sein: Bremsen, Lenkung, Licht, Reifen, Sicht.');

  // ---------------- Partner ----------------
  q('partner', 'Was gilt für Velostreifen?',
    ['Velostreifen mit ununterbrochener Linie dürfen nicht befahren werden', 'Velostreifen mit unterbrochener Linie dürfen befahren werden, wenn Velofahrende nicht behindert werden', 'Auf Velostreifen darf man kurz parkieren'], [0, 1],
    'Radstreifen mit unterbrochener Linie dürfen befahren werden, wenn der Veloverkehr nicht behindert wird (Art. 40 VRV). Parkieren auf Radstreifen ist verboten.');
  q('partner', 'Ein 10-jähriges Kind fährt mit dem Velo auf dem Trottoir. Es gibt keinen Radweg oder Velostreifen. Ist das erlaubt?',
    ['Ja, Kinder bis 12 Jahre dürfen das, mit Rücksicht auf Fussgänger', 'Nein, Velos gehören immer auf die Fahrbahn', 'Nur in Begleitung Erwachsener'], [0],
    'Seit 2021 dürfen Kinder bis 12 Jahre auf dem Trottoir Velo fahren, wenn kein Radweg oder Velostreifen vorhanden ist.');
  q('partner', 'Eine blinde Person hält ihren weissen Stock hoch, um zu zeigen, dass sie die Fahrbahn überqueren will. Was tust du?',
    ['Anhalten und ihr den Vortritt gewähren', 'Hupen, damit sie weiss, dass ich komme', 'Vorsichtig an ihr vorbeifahren'], [0],
    'Unbegleiteten Blinden ist der Vortritt stets zu gewähren, wenn sie durch Hochhalten des weissen Stocks anzeigen, dass sie queren wollen (Art. 6 VRV).');
  q('partner', 'Was gilt für Fussgänger in einer Tempo-30-Zone?',
    ['Sie dürfen die Fahrbahn überall überqueren', 'Sie haben dabei keinen Vortritt', 'Sie haben überall Vortritt'], [0, 1],
    'In der Tempo-30-Zone dürfen Fussgänger überall queren, haben aber keinen Vortritt (anders als in der Begegnungszone).');
  q('partner', 'Du biegst rechts ab. Worauf achtest du besonders?',
    ['Auf Velofahrende, die rechts neben dir geradeaus fahren', 'Auf Fussgänger, die die Strasse überqueren, in die ich einbiege', 'Auf nichts, Rechtsabbiegen ist immer ungefährlich'], [0, 1],
    'Spiegel und Schulterblick vor dem Abbiegen.');
  q('partner', 'Du überholst einen Reiter auf einem Pferd. Was beachtest du?',
    ['Langsam und mit grossem Abstand überholen', 'Hupen, damit das Pferd ausweicht', 'Schnell vorbeifahren, damit es kurz ist'], [0],
    'Pferde sind schreckhaft. Langsam, mit Abstand und ohne Lärm vorbeifahren.');
  q('partner', 'Was gilt in der Nähe von Lastwagen?',
    ['Sich nicht im toten Winkel aufhalten', 'Bei abbiegenden Lastwagen nicht rechts danebenstellen', 'Lastwagenlenkende sehen rundherum alles'], [0, 1],
    'Lastwagen haben grosse tote Winkel, besonders rechts und direkt vorne.');
  q('partner', 'Was gilt für ältere oder gebrechliche Menschen im Verkehr?',
    ['Besondere Rücksicht nehmen', 'Mit langsamen Reaktionen und Bewegungen rechnen', 'Sie haben auf der Strasse immer Vortritt'], [0, 1],
    'Gegenüber älteren und gebrechlichen Menschen gilt erhöhte Vorsicht.');

  // ---------------- Unfall ----------------
  q('unfall', 'Was gehört zum richtigen Verhalten bei einem Unfall mit Verletzten?',
    ['Die Unfallstelle sichern', 'Die Sanität alarmieren und Erste Hilfe leisten', 'Die Fahrzeuge sofort wegfahren, bevor die Polizei kommt'], [0, 1],
    'Sichern, alarmieren, helfen. Spuren nur verändern, wenn es für die Sicherheit nötig ist.');
  q('unfall', 'Welche Nummer wählst du für die Sanität (Ambulanz)?',
    ['144', '117', '118'], [0], '144 Sanität, 117 Polizei, 118 Feuerwehr, 112 Euronotruf, 1414 Rega.');
  q('unfall', 'Welche Nummer hat die Polizei?',
    ['117', '144', '1414'], [0], '117 Polizei.');
  q('unfall', 'Welche Nummer hat die Feuerwehr?',
    ['118', '117', '140'], [0], '118 Feuerwehr.');
  q('unfall', 'Du beschädigst beim Parkieren ein leeres Auto. Der Halter ist nicht auffindbar. Was tust du?',
    ['Sofort die Polizei benachrichtigen', 'Einen Zettel mit meiner Adresse hinterlassen genügt', 'Weiterfahren, es ist nur ein kleiner Kratzer'], [0],
    'Bei Sachschaden den Geschädigten sofort benachrichtigen. Ist das nicht möglich, unverzüglich die Polizei.');
  q('unfall', 'Bei einem Unfall wurde eine Person verletzt. Musst du die Polizei benachrichtigen?',
    ['Ja, immer', 'Nur wenn die Verletzung schwer ist', 'Nein, wenn wir uns einigen'], [0],
    'Bei Personenschaden müssen die Beteiligten immer die Polizei benachrichtigen.');
  q('unfall', 'Eine verletzte Person ist bewusstlos, atmet aber normal. Was tust du?',
    ['Sie in die Seitenlage bringen', 'Ihr etwas zu trinken geben', 'Sie hinsetzen'], [0],
    'Die Seitenlage hält die Atemwege frei.');
  q('unfall', 'Wie weit hinter dem Fahrzeug stellst du das Pannensignal auf einer normalen Strasse mindestens auf?',
    ['50 m', '10 m', '200 m'], [0], 'Mindestens 50 m, auf Strassen mit schnellem Verkehr (z.B. Autobahn) mindestens 100 m.');
  q('unfall', 'Wie weit hinter dem Fahrzeug stellst du das Pannensignal auf der Autobahn mindestens auf?',
    ['100 m', '50 m', '30 m'], [0], 'Auf Strassen mit schnellem Verkehr mindestens 100 m.');
  q('unfall', 'Was gilt für das Wegfahren nach einem Unfall ohne Pflichten zu erfüllen (Führerflucht)?',
    ['Es ist strafbar', 'Es ist erlaubt, wenn nur Sachschaden entstanden ist', 'Es ist erlaubt, wenn niemand zugeschaut hat'], [0],
    'Wer seine Pflichten nach einem Unfall nicht erfüllt, macht sich strafbar, egal ob nur Sachschaden entstanden ist. Bei Personenschaden drohen besonders harte Strafen.');
  q('unfall', 'Wie lautet die Notrufnummer der Rega?',
    ['1414', '144', '1818'], [0], 'Rega: 1414.');

  // ---------------- Massnahmen ----------------
  q('massnahmen', 'Du fährst innerorts (netto) 8 km/h zu schnell. Was droht dir?',
    ['Eine Ordnungsbusse von CHF 120', 'Ein Ausweisentzug von 1 Monat', 'Eine Verwarnung'], [0],
    'Innerorts 6–10 km/h: Ordnungsbusse CHF 120, ohne Administrativmassnahme.');
  q('massnahmen', 'Du fährst innerorts (netto) 18 km/h zu schnell, erstmals. Was ist die Folge?',
    ['Anzeige mit Busse und eine Verwarnung', 'Nur eine Ordnungsbusse', 'Ausweisentzug von mindestens 3 Monaten'], [0],
    'Innerorts 16–20 km/h = leichte Widerhandlung: Anzeige und Verwarnung (wenn in den letzten 2 Jahren keine Massnahme).');
  q('massnahmen', 'Du fährst innerorts (netto) 25 km/h zu schnell. Wie wird das eingestuft?',
    ['Schwere Widerhandlung, Ausweisentzug mindestens 3 Monate', 'Leichte Widerhandlung, Verwarnung', 'Ordnungsbusse'], [0],
    'Innerorts ab 25 km/h: schwere Widerhandlung.');
  q('massnahmen', 'Du fährst auf der Autobahn (netto) 32 km/h zu schnell, erstmals. Was ist die Folge?',
    ['Mittelschwere Widerhandlung, Ausweisentzug mindestens 1 Monat', 'Ordnungsbusse', 'Rasertatbestand'], [0],
    'Autobahn 31–34 km/h = mittelschwer.');
  q('massnahmen', 'Ab welcher gefahrenen Geschwindigkeit gilt innerorts (Höchstgeschwindigkeit 50 km/h) der Rasertatbestand?',
    ['Ab 100 km/h', 'Ab 80 km/h', 'Ab 120 km/h'], [0], 'Bei Höchstgeschwindigkeit bis 50 km/h: Überschreitung um mindestens 50 km/h.');
  q('massnahmen', 'Ab welcher gefahrenen Geschwindigkeit gilt auf der Autobahn (120 km/h) der Rasertatbestand?',
    ['Ab 200 km/h', 'Ab 180 km/h', 'Ab 160 km/h'], [0], 'Bei Höchstgeschwindigkeit über 80 km/h: Überschreitung um mindestens 80 km/h.');
  q('massnahmen', 'Was ist die Folge einer erstmaligen leichten Widerhandlung (ohne Massnahme in den letzten 2 Jahren)?',
    ['Verwarnung', 'Ausweisentzug von mindestens 3 Monaten', 'Verfall des Ausweises'], [0],
    'Leichte Widerhandlung: Verwarnung, wenn in den 2 Jahren davor kein Entzug und keine andere Massnahme verfügt wurde.');
  q('massnahmen', 'Du fährst mit 0,6 ‰ und begehst keine weitere Widerhandlung (kein Alkoholverbot). Wie wird das eingestuft?',
    ['Leichte Widerhandlung', 'Schwere Widerhandlung', 'Gar nicht, erst ab 0,8 ‰'], [0],
    '0,5–0,79 ‰ ohne weitere Widerhandlung = leicht; mit weiterer Widerhandlung = mittelschwer; ab 0,8 ‰ = schwer.');
  q('massnahmen', 'Du fährst ausserorts (netto) 12 km/h zu schnell. Was droht dir?',
    ['Ordnungsbusse von CHF 160', 'Verwarnung', 'Ausweisentzug'], [0], 'Ausserorts 11–15 km/h: CHF 160.');
  q('massnahmen', 'Ab wie vielen km/h Überschreitung (netto) ausserorts droht eine schwere Widerhandlung?',
    ['Ab 30 km/h', 'Ab 20 km/h', 'Ab 40 km/h'], [0], 'Ausserorts/Autostrasse ab 30 km/h: schwer.');

  // ---------------- Weitere Signalfragen (offizielle Signalbilder) ----------------
  q('signale', 'Was bedeutet dieses Signal?',
    ['Ab hier gilt die allgemeine Höchstgeschwindigkeit 50 km/h im ganzen Ort', 'Höchstens 50 km/h nur bis zur nächsten Verzweigung', 'Empfohlene Geschwindigkeit 50 km/h'], [0],
    '«Höchstgeschwindigkeit 50 generell» gilt im ganzen dicht bebauten Gebiet bis zum Signal «Ende der Höchstgeschwindigkeit 50 generell».', '2.30.1');
  q('signale', 'Was gilt nach diesem Signal (sofern nichts anderes signalisiert ist)?',
    ['Höchstens 80 km/h', 'Höchstens 100 km/h', 'Keine Geschwindigkeitsbeschränkung'], [0],
    '«Ende der Höchstgeschwindigkeit 50 generell»: Ausserorts gilt die allgemeine Höchstgeschwindigkeit von 80 km/h.', '2.53.1');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Mindestgeschwindigkeit 30 km/h', 'Höchstgeschwindigkeit 30 km/h', 'Empfohlene Geschwindigkeit 30 km/h'], [0],
    'Blaues rundes Gebotssignal mit Zahl = Mindestgeschwindigkeit. Wer nicht so schnell fahren kann oder darf, darf hier nicht weiterfahren.', '2.31');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Überholverbot nur für Lastwagen', 'Überholverbot für alle Fahrzeuge', 'Lastwagen dürfen nicht überholt werden'], [0],
    '«Überholen für Lastwagen verboten»: Gilt für schwere Motorwagen zum Sachentransport. Personenwagen dürfen überholen.', '2.45');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Das Überholverbot ist aufgehoben', 'Überholen ist verboten', 'Ende aller Beschränkungen'], [0],
    '«Ende des Überholverbotes».', '2.55');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Mehrere zuvor signalisierte Beschränkungen sind aufgehoben', 'Ende der Autobahn', 'Ab hier gibt es keine Höchstgeschwindigkeit'], [0],
    '«Freie Fahrt»: Es gelten wieder die allgemeinen Verkehrsregeln, also auch die allgemeinen Höchstgeschwindigkeiten.', '2.58');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Verbot für Motorwagen', 'Verbot für Motorräder', 'Parkverbot für Personenwagen'], [0],
    '«Verbot für Motorwagen»: gilt für alle mehrspurigen Motorfahrzeuge, nicht aber für Motorfahrräder.', '2.03');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Verbot für Lastwagen', 'Achtung Lastwagenverkehr', 'Überholverbot für Lastwagen'], [0],
    '«Verbot für Lastwagen»: gilt für schwere Motorwagen zum Sachentransport.', '2.07');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Wenden verboten', 'Linksabbiegen verboten', 'Kreisverkehr'], [0], '«Wenden verboten».', '2.46');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Linksabbiegen verboten', 'Wenden verboten', 'Einbahnstrasse nach links'], [0], '«Abbiegen nach links verboten».', '2.43');
  q('signale', 'Was bedeutet dieses Signal?',
    ['An dieser Stelle muss rechts abgebogen werden', 'Rechtsabbiegen verboten', 'Rechtskurve'], [0],
    '«Rechtsabbiegen»: Blaues Gebotssignal, du musst in Pfeilrichtung abbiegen.', '2.37');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Schneeketten obligatorisch', 'Winterreifen empfohlen', 'Achtung Glatteis'], [0],
    'Weiterfahrt nur mit Schneeketten an mindestens zwei Antriebsrädern derselben Achse.', '2.48');
  q('signale', 'Was gilt in dieser Zone?',
    ['Höchstgeschwindigkeit 20 km/h', 'Fussgänger haben Vortritt, dürfen Fahrzeuge aber nicht unnötig behindern', 'Parkieren ist überall erlaubt'], [0, 1],
    'Begegnungszone: 20 km/h, Fussgänger mit Vortritt, Parkieren nur auf gekennzeichneten Stellen.', '2.59.5');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Gemeinsamer Weg für Velos und Fussgänger', 'Velos und Fussgänger verboten', 'Velos müssen schieben'], [0],
    'Velofahrende müssen hier auf Fussgänger besonders Rücksicht nehmen.', '2.63.1');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Radweg: für Velos und Mofas obligatorisch, für Autos verboten', 'Velos verboten', 'Velo-Parkplatz'], [0],
    'Radfahrer und Motorfahrradfahrer müssen den Radweg benützen; andere Fahrzeuge dürfen ihn nicht befahren.', '2.60');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Einbahnstrasse, in der Velos auch entgegen fahren dürfen', 'Velos verboten', 'Radweg rechts'], [0],
    'Mit Velo-Gegenverkehr rechnen!', '4.08.1');
  q('signale', 'Wovor warnt dieses Signal?',
    ['Vor Schleudergefahr (glatte Fahrbahn)', 'Vor einer kurvenreichen Strecke', 'Vor einem betrunkenen Fahrer'], [0],
    'Schleudergefahr: glatter Belag, Spurrillen oder Vereisung.', '1.05');
  q('signale', 'Wovor warnt dieses Signal?',
    ['Vor einem Bahnübergang mit Schranken', 'Vor einer Baustelle', 'Vor einer Zollstelle'], [0],
    'Vorsignal «Schranken».', '1.15');
  q('signale', 'Wovor warnt dieses Signal?',
    ['Vor einem Bahnübergang ohne Schranken', 'Vor einer Tramstrecke', 'Vor einer Autobahneinfahrt'], [0],
    'Vorsignal «Bahnübergang ohne Schranken»: mit Blinklicht oder nur Andreaskreuz.', '1.16');
  q('signale', 'Wovor warnt dieses Signal?',
    ['Vor Kindern auf der Fahrbahn', 'Vor einem Fussgängerstreifen', 'Vor einer Fussgängerzone'], [0],
    'Steht bei Schulen, Spielplätzen u.ä. Tempo reduzieren und bremsbereit sein.', '1.23');
  q('signale', 'Wo steht dieses Gefahrensignal ausserorts normalerweise?',
    ['150–250 m vor der Gefahrenstelle', 'Direkt bei der Gefahrenstelle', '1 km vor der Gefahrenstelle'], [0],
    'Gefahrensignale stehen ausserorts 150–250 m, innerorts kurz vor der Gefahrenstelle (sonst mit Distanztafel).', '1.14');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Parkieren mit Parkscheibe', 'Parkieren gegen Gebühr', 'Parkhaus'], [0],
    'Ohne Zeitangabe = Blaue Zone: Werktags 08.00–19.00 Uhr mit Parkscheibe (in der Regel 1 Stunde).', '4.18');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Beginn einer Autostrasse', 'Beginn einer Autobahn', 'Ende der Autostrasse'], [0],
    'Autostrasse: allgemeine Höchstgeschwindigkeit 100 km/h, nur Motorfahrzeuge, die mind. 80 km/h fahren können und dürfen.', '4.03');
  q('signale', 'Was bedeutet dieses Signal?',
    ['Ausstellplatz für langsame Fahrzeuge', 'Parkplatz', 'Abstellplatz für Pannenfahrzeuge'], [0],
    'Langsame Fahrzeuge weichen hier aus, um das Überholen zu erleichtern. Freiwilliges Halten und Parkieren verboten.', '4.15');
  q('signale', 'Was zeigt diese Zusatztafel unter «Stop» oder «Kein Vortritt»?',
    ['Den Verlauf der Hauptstrasse', 'Eine Umleitung', 'Eine Sackgasse'], [0],
    '«Richtung der Hauptstrasse»: Der breite Strich ist die Hauptstrasse. Ihren Fahrzeugen ist der Vortritt zu lassen.', '5.09');
  q('signale', 'Was bedeutet diese Markierung?',
    ['Doppellinie: Von der Seite der Leitlinie her darf man sie überfahren', 'Man darf sie von beiden Seiten überfahren', 'Man darf sie von keiner Seite überfahren'], [0],
    'Doppellinie (6.04): Wer auf der Seite der Sicherheitslinie fährt, darf nicht hinüber.', '6.04');
  q('signale', 'Was kündigt diese Markierung (lange Striche, kurze Lücken) an?',
    ['Eine Sicherheitslinie', 'Einen Parkplatz', 'Das Ende des Überholverbots'], [0],
    'Vorwarnlinie: Bald beginnt eine Sicherheitslinie, Überholmanöver jetzt nicht mehr beginnen.', '6.05');
  q('signale', 'Was bedeutet diese Markierung?',
    ['Sperrfläche: darf nicht befahren werden', 'Parkfläche', 'Darf zum Abbiegen befahren werden'], [0],
    'Sperrflächen (weiss schraffiert) dürfen nicht befahren werden.', '6.20');
  q('signale', 'Was bedeutet die gelbe Zickzacklinie?',
    ['Haltestelle des öffentlichen Verkehrs', 'Halten nur zum Ein- und Aussteigenlassen, ohne den Bus zu behindern', 'Parkplatz für Taxis'], [0, 1],
    'Zickzacklinie (6.21): Bus-Haltestelle.', '6.21');
  q('signale', 'Was bedeuten diese Pfeile auf dem Fahrstreifen?',
    ['Ich darf die Verzweigung nur in Pfeilrichtung befahren', 'Es sind nur Empfehlungen', 'Sie gelten nur für Busse'], [0],
    'Weisse Einspurpfeile sind verbindlich (gelbe Pfeile gelten nur für Busse).', '6.06');
  q('signale', 'Was zeigt dieses Lichtsignal-System über der Fahrbahn?',
    ['Rotes Kreuz: Fahrstreifen gesperrt', 'Grüner Pfeil: Fahrstreifen offen', 'Gelber Blinkpfeil: Fahrstreifen behalten'], [0, 1],
    'Gelb blinkender Schrägpfeil: den Fahrstreifen baldmöglichst in Pfeilrichtung verlassen.', '2.65');
  q('vortritt', 'Was bedeutet dieses Signal vor einer Verengung?',
    ['Ich habe Vortritt vor dem Gegenverkehr', 'Ist ein entgegenkommendes Fahrzeug schon in der Verengung, muss ich warten', 'Ich muss immer anhalten'], [0, 1],
    '«Vortritt vor dem Gegenverkehr» (weisser Pfeil = deine Richtung).', '3.10');
  q('vortritt', 'Du fährst bei diesem Signal in einen Kreisel. Was gilt?',
    ['Den Fahrzeugen im Kreis (von links) den Vortritt lassen', 'Beim Einfahren nicht blinken', 'Den einfahrenden Fahrzeugen von rechts den Vortritt lassen'], [0, 1],
    'Kreisverkehrsplatz mit «Kein Vortritt»: Vortritt den Fahrzeugen im Kreis. Einfahren nicht anzeigen, Verlassen rechts anzeigen.', '2.41.1');
  q('parkieren', 'Was ist bei diesem Signal verboten?',
    ['Kurzes Anhalten, um jemanden aussteigen zu lassen', 'Parkieren', 'Verkehrsbedingtes Anhalten im Stau'], [0, 1],
    '«Halten verboten»: kein freiwilliges Halten und damit auch kein Parkieren. Verkehrsbedingtes Anhalten bleibt erlaubt.', '2.49');
  q('parkieren', 'Du kommst um 09.10 Uhr (Werktag) in der Blauen Zone an. Wie stellst du die Parkscheibe ein, und bis wann darfst du bleiben?',
    ['09.30 Uhr, wegfahren bis 10.30 Uhr', '09.10 Uhr, wegfahren bis 10.10 Uhr', '09.00 Uhr, wegfahren bis 10.00 Uhr'], [0],
    'Pfeil auf den nächsten Strich nach der Ankunft (09.30), Parkdauer 1 Stunde (Anhang 3 SSV).');
  q('parkieren', 'Du kommst um 12.00 Uhr (Werktag) in der Blauen Zone an. Bis wann darfst du parkieren?',
    ['Bis 14.30 Uhr', 'Bis 13.00 Uhr', 'Bis 13.30 Uhr'], [0],
    'Mittagsregel: Bei Ankunft zwischen 11.30 und 13.29 Uhr darfst du bis 14.30 Uhr bleiben.');
  q('parkieren', 'Du kommst um 18.30 Uhr (Werktag) in der Blauen Zone an. Bis wann darfst du parkieren?',
    ['Bis 09.00 Uhr am nächsten Morgen', 'Bis 19.30 Uhr', 'Bis 19.00 Uhr'], [0],
    'Bei Ankunft zwischen 18.00 und 07.59 Uhr darfst du bis 09.00 Uhr bleiben (Scheibe auf den nächsten Strich stellen).');
  q('parkieren', 'Wo ist das Parkieren ebenfalls verboten?',
    ['Auf Brücken', 'Näher als 20 m bei Bahnübergängen', 'Auf einem markierten weissen Parkfeld'], [0, 1],
    'Weitere Parkverbote: auf Brücken, näher als 20 m bei Bahnübergängen, auf und neben Radstreifen (Art. 19 VRV).');
  q('autobahn', 'Eine Autobahn hat drei Fahrstreifen in deiner Richtung. Du fährst mit Wohnwagen. Was gilt?',
    ['Ich darf den äussersten linken Fahrstreifen nicht benützen', 'Ich darf höchstens 100 km/h fahren (Anhänger bis 3,5 t)', 'Ich muss immer auf dem mittleren Streifen fahren'], [0, 1],
    'Den äussersten linken Streifen dürfen nur Fahrzeuge benützen, die schneller als 100 km/h fahren dürfen (Art. 36 Abs. 6 VRV).');
  q('autobahn', 'Was gilt im Tunnel?',
    ['Wenden und Rückwärtsfahren sind verboten', 'Halten nur im Notfall, dann Motor abstellen', 'Tagfahrlicht genügt'], [0, 1],
    'In Tunneln: nicht wenden, nicht rückwärtsfahren, nur im Notfall halten, immer beleuchtet (Abblendlicht).', '4.07');

  q('autobahn', 'Wo liegt die Rettungsgasse auf einer Autobahn mit drei Fahrstreifen in deiner Richtung?',
    ['Zwischen dem linken und dem mittleren Fahrstreifen', 'Zwischen dem mittleren und dem rechten Fahrstreifen', 'Auf dem Pannenstreifen'], [0],
    'Immer zwischen dem äussersten linken und dem rechts daneben liegenden Fahrstreifen. Links fahrende weichen nach links, alle anderen nach rechts aus.');
  // ---------------- Assistenzsysteme & moderne Technik ----------------
  q('technik', 'Dein Auto hat einen Spurhalteassistenten und einen Abstandstempomaten. Beide sind auf der Autobahn eingeschaltet. Was gilt?',
    ['Ich darf das Lenkrad kurz loslassen, das Auto hält die Spur ja selbst', 'Ich muss das Lenkrad halten und den Verkehr dauernd beobachten', 'Ich bleibe für Abstand und Spur verantwortlich'], [1, 2],
    'Fahrassistenten unterstützen nur. Die Lenkvorrichtung darf nicht losgelassen werden (Art. 3 Abs. 3 VRV), die Aufmerksamkeit gehört dem Verkehr (Art. 3 Abs. 1 VRV).');
  q('technik', 'Was bewirkt ABS bei einer Vollbremsung?',
    ['Die Räder blockieren nicht, das Auto bleibt lenkbar', 'Der Bremsweg ist auf jedem Untergrund kürzer', 'Ich kann gleichzeitig bremsen und einem Hindernis ausweichen'], [0, 2],
    'ABS verhindert das Blockieren der Räder, so bleibt das Auto lenkbar. Der Bremsweg wird nicht in jedem Fall kürzer, auf Schnee oder Kies kann er sogar länger sein.');
  q('technik', 'Wie bremst du mit ABS in einer Notsituation richtig?',
    ['Bremspedal kräftig durchtreten und gedrückt halten, auch wenn es vibriert', 'Stotterbremsen, also immer wieder kurz lösen', 'Nur leicht bremsen, damit das ABS nicht eingreift'], [0],
    'Mit ABS: voll bremsen und das Pedal gedrückt halten. Das Vibrieren ist normal. Stotterbremsen ist nur ohne ABS sinnvoll.');
  q('technik', 'Was stimmt zum ESP (Schleuderschutz)?',
    ['Es hilft, ein Schleudern zu verhindern, indem es einzelne Räder abbremst', 'Mit ESP kann man Kurven schneller durchfahren als ohne', 'Auch mit ESP kann ein Auto bei zu hohem Tempo aus der Kurve fliegen'], [0, 2],
    'ESP stabilisiert das Fahrzeug, setzt aber die Physik nicht ausser Kraft. Die Geschwindigkeit muss immer den Verhältnissen angepasst sein.');
  q('technik', 'Dein Totwinkelwarner zeigt beim Fahrstreifenwechsel nichts an. Was tust du?',
    ['Ich wechsle sofort, das System hat ja nichts erkannt', 'Ich schaue trotzdem in den Spiegel und mache den Schulterblick', 'Ich blinke rechtzeitig'], [1, 2],
    'Totwinkelwarner erkennen nicht alles, z. B. sehr schnelle Fahrzeuge oder Velos. Spiegel, Schulterblick und Blinken bleiben Pflicht.');
  q('technik', 'Die Verkehrszeichenerkennung im Cockpit zeigt «80», am Strassenrand steht ein Signal «60». Was gilt?',
    ['80 km/h, die Anzeige im Auto ist aktueller', '60 km/h, massgebend ist das Signal an der Strasse', 'Der Mittelwert, also 70 km/h'], [1],
    'Die Verkehrszeichenerkennung kann sich irren. Es gelten immer die Signale an der Strasse.', '2.30');
  q('technik', 'Bei starkem Schneefall meldet dein Auto «Assistenzsysteme nicht verfügbar». Woran liegt das wahrscheinlich?',
    ['Schnee oder Eis verdecken Radar- oder Kamerasensoren', 'Das Auto ist defekt und darf nicht mehr fahren', 'Bei Schnee sind Assistenzsysteme verboten'], [0],
    'Sensoren und Kamerafenster müssen sauber und frei sein. Schnee, Eis, Schmutz oder starker Regen können die Systeme ausser Betrieb setzen.');
  q('technik', 'Wann darfst du nach Schweizer Recht während der Fahrt das Lenkrad loslassen?',
    ['Wenn ein genehmigter Autobahnpilot auf einer richtungsgetrennten Autobahn aktiviert ist', 'Wenn der Spurhalteassistent eingeschaltet ist', 'Auf geraden Strassen ohne Verkehr'], [0],
    'Grundsätzlich darf die Lenkvorrichtung nicht losgelassen werden (Art. 3 Abs. 3 VRV). Ausnahme beim Fahren: ein genehmigter, aktivierter Autobahnpilot auf richtungsgetrennten Autobahnen (Art. 23 VAF).');
  q('technik', 'Der Autobahnpilot ist aktiviert. Was musst du beachten?',
    ['Ich muss jederzeit bereit sein, die Fahrzeugbedienung wieder zu übernehmen', 'Ich darf auf den Rücksitz wechseln', 'Das Sichtfeld muss frei bleiben'], [0, 2],
    'Bei aktiviertem Autobahnpilot musst du den Verkehr nicht dauernd überwachen, aber in einer Position bleiben, in der du jederzeit übernehmen kannst. Das Sichtfeld muss frei bleiben (Art. 23 Abs. 3 VAF).');
  q('technik', 'Wann musst du beim Autobahnpiloten die Bedienung selbst übernehmen?',
    ['Sobald mich das System dazu auffordert', 'Sobald ich erkenne, dass das System nicht mehr sicher und regelkonform fahren kann', 'Erst bei der nächsten Ausfahrt'], [0, 1],
    'Übernehmen musst du bei einer Aufforderung des Systems oder wenn du erkennst bzw. erkennen müsstest, dass die Voraussetzungen nicht mehr gegeben sind (Art. 23 Abs. 4 VAF).');
  q('technik', 'Dein Auto kann per App selbst einparken, während du daneben stehst. Was gilt?',
    ['Ich darf aussteigen, wenn das System dies vorsieht', 'Ich muss das Manöver überwachen und bei Bedarf abbrechen', 'Ich darf in der Zwischenzeit einkaufen gehen'], [0, 1],
    'Beim Einparkassistenten darfst du die Lenkvorrichtung loslassen und aussteigen, sofern das System dies vorsieht. Du musst das Parkieren aber überwachen und nötigenfalls abbrechen (Art. 3 Abs. 3bis VRV).');
  q('technik', 'Was ist beim Fahren mit einem Elektroauto besonders zu beachten?',
    ['Bei tiefem Tempo hören Fussgänger das Auto oft nicht', 'Elektroautos dürfen innerorts 60 km/h fahren', 'Es beschleunigt stark, darum gefühlvoll Gas geben'], [0, 2],
    'Elektroautos sind leise und beschleunigen kräftig. Für sie gelten die gleichen Höchstgeschwindigkeiten wie für alle anderen Autos.');
  q('technik', 'Was gilt in der Schweiz für Radarwarner?',
    ['Sie sind erlaubt, wenn sie ausgeschaltet sind', 'Schon das Mitführen ist strafbar, das Gerät wird eingezogen', 'Auch eine Handy-App zum Warnen vor Kontrollen zu verwenden, ist strafbar'], [1, 2],
    'Geräte gegen Verkehrskontrollen: Einbauen, Mitführen und Verwenden werden gebüsst, die Geräte eingezogen. Strafbar ist auch, andere Geräte (z. B. Handy-Apps) zum Warnen vor Kontrollen zu verwenden (Art. 98a SVG).');
  q('technik', 'Du willst unterwegs ein neues Ziel ins Navi eingeben. Was ist richtig?',
    ['An einem geeigneten Ort anhalten oder die Beifahrerin eingeben lassen', 'Bei langsamer Fahrt ist das Eintippen erlaubt', 'Wenn möglich die Sprachsteuerung benützen'], [0, 2],
    'Informationssysteme dürfen deine Aufmerksamkeit nicht beeinträchtigen (Art. 3 Abs. 1 VRV). Navi möglichst vor der Fahrt programmieren.');
  q('technik', 'Du fährst rückwärts aus einem Parkfeld. Dein Auto hat eine Rückfahrkamera. Was gilt?',
    ['Ich verlasse mich ganz auf die Kamera', 'Ich schaue zusätzlich selbst nach hinten und zur Seite', 'Ich fahre nur im Schritttempo rückwärts'], [1, 2],
    'Kameras und Sensoren zeigen nicht alles, z. B. kleine Kinder oder Querverkehr von der Seite. Rückwärts nur im Schritttempo (Art. 17 Abs. 2 VRV).');
  window.QUESTIONS = Q;
})();
