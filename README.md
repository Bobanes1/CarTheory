# CarTheory – Autoprüfung Schweiz 🇨🇭

Lern-App für die **Basistheorieprüfung Kategorie B** in der Schweiz. Sie läuft im Browser, auch auf dem Handy, und nach dem ersten Laden auch offline (PWA).

## Funktionen
- **Lernen**: 15 Kapitel mit der Theorie, vom Weg zum Führerausweis über Vortritt, Signale, Parkieren, Autobahn und Assistenzsysteme (ABS, ESP, Fahrassistenten, Autobahnpilot nach VAF, Elektroautos) bis zu Bussen und Administrativmassnahmen. Mit den offiziellen Signalbildern und Erklär-Grafiken (Rechtsvortritt, Kreisel, Linksabbiegen, Rettungsgasse, Reissverschluss, Rechtsvorbeifahren, Halteverbote, Anhalteweg, Abstand, Pannensignal, toter Winkel, Fussgängerstreifen)
- **Üben**: 247 Fragen im Prüfungsstil, viele davon mit offiziellem Signalbild (3 Antworten, davon 1 oder 2 richtig), mit sofortiger Lösung und Erklärung
- **Fehler wiederholen**: Falsch beantwortete Fragen kommen automatisch wieder
- **Prüfungssimulation**: 50 Fragen, 45 Minuten, 150 Punkte, bestanden ab 135, mit Auswertung pro Kapitel
- **Fallbeispiele**: 26 Verkehrssituationen als Grafik von oben. Bei 11 Verzweigungen tippt man die Fahrzeuge in der richtigen Reihenfolge an (Rechtsvortritt, Linksabbiegen, Stop, Kein Vortritt, Hauptstrasse, Tram, Blaulicht), bei 15 Situationen wählt man das richtige Verhalten (Kreisel, Fussgängerstreifen, Bus, Sicherheitslinie, Rettungsgasse, Bahnübergang …)
- **Alle Signale**: Übersicht über alle 276 Signale, Zusatztafeln, Markierungen und Leiteinrichtungen der Signalisationsverordnung (SSV, Anhang 2) mit Suche, Gruppen, Erklärung und Signal-Quiz
- **Anhalteweg-Rechner**
- **Darkmode**: Auto (folgt dem Handy), Hell oder Dunkel, umschaltbar oben rechts oder unter «Mehr»
- Der Fortschritt wird lokal gespeichert

## Android-App (APK)
Bei jedem Push baut GitHub Actions (`.github/workflows/android.yml`) automatisch ein APK und veröffentlicht es als **GitHub Release** (Tag `v1.0.<Build-Nr>`).

**Installieren:** Auf dem Handy die neueste Release-Seite öffnen (Repository → *Releases*), die Datei `CarTheory-1.0.x.apk` herunterladen und öffnen. Android fragt beim ersten Mal, ob der Browser Apps installieren darf («Unbekannte Apps installieren»). Das muss einmal erlaubt werden.

Das Android-Projekt (`android/`) ist eine schlanke WebView-Hülle, die die Web-App offline aus den App-Assets lädt.

**Eigener Signaturschlüssel (empfohlen für Updates):** Ohne Schlüssel signiert der Build mit einem wechselnden Debug-Schlüssel. Ein Update lässt sich dann eventuell nur nach dem Deinstallieren der alten Version installieren, und dabei geht der Lernfortschritt verloren. Für stabile Updates einmalig einen Schlüssel erzeugen:

```bash
keytool -genkeypair -v -keystore cartheory.jks -alias cartheory -keyalg RSA -keysize 2048 -validity 10000
```

Dann unter *Settings → Secrets and variables → Actions* diese Secrets anlegen: `CARTHEORY_KEYSTORE_BASE64` (Ausgabe von `base64 -w0 cartheory.jks`), `CARTHEORY_KEYSTORE_PASSWORD`, `CARTHEORY_KEY_ALIAS` (`cartheory`) und `CARTHEORY_KEY_PASSWORD`. Die `.jks`-Datei nie ins Repository hochladen.

## Starten
Kein Build nötig. Lokal einen Webserver starten:

```bash
python3 -m http.server 8000
```

Dann <http://localhost:8000> öffnen. Für die Nutzung auf dem Handy kann der Ordner z.B. mit GitHub Pages veröffentlicht und dort «Zum Home-Bildschirm hinzufügen» gewählt werden.

## Quellen
Signalbilder und Regeln: Signalisationsverordnung (SSV, SR 741.21) und Verkehrsregelnverordnung (VRV, SR 741.11), Stand 1. Juli 2026, von fedlex.admin.ch. Amtliche Erlasse sind nach Art. 5 URG nicht urheberrechtlich geschützt. Die Bilder in `img/signs/` wurden aus Anhang 2 der SSV ausgeschnitten, die Daten stehen in `js/signdata.js`.

Schrift: [Inter](https://github.com/rsms/inter) (SIL Open Font License 1.1), lokal in `fonts/`. Symbole: [Lucide](https://lucide.dev) (ISC-Lizenz), in `js/icons.js`. Lizenztexte in `licenses/`.

## Hinweis
Inoffizielles Lernhilfsmittel. Die Inhalte beruhen auf dem Schweizer Strassenverkehrsrecht (SVG, VRV, SSV, VZV). Verbindlich sind die aktuellen Gesetzestexte auf fedlex.admin.ch und die Angaben des kantonalen Strassenverkehrsamts. Die offiziellen Prüfungsfragen sind nicht öffentlich. Die Fragen hier sind eigene Übungsfragen im gleichen Stil.
