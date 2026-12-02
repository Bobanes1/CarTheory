# CarTheory – Autoprüfung Schweiz 🇨🇭

Lern-App für die **Basistheorieprüfung Kategorie B** in der Schweiz. Sie läuft im Browser, auch auf dem Handy, und nach dem ersten Laden auch offline (PWA).

## Funktionen
- **Lernen**: 14 Kapitel mit der Theorie, vom Weg zum Führerausweis über Vortritt, Signale, Parkieren und Autobahn bis zu Bussen und Administrativmassnahmen
- **Üben**: 191 Fragen im Prüfungsstil (3 Antworten, davon 1 oder 2 richtig), mit sofortiger Lösung und Erklärung
- **Fehler wiederholen**: Falsch beantwortete Fragen kommen automatisch wieder
- **Prüfungssimulation**: 50 Fragen, 45 Minuten, 150 Punkte, bestanden ab 135, mit Auswertung pro Kapitel
- **Signal-Trainer**: 30 Schweizer Signale mit Erklärung und Quiz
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

## Hinweis
Inoffizielles Lernhilfsmittel. Die Inhalte beruhen auf dem Schweizer Strassenverkehrsrecht (SVG, VRV, SSV, VZV). Verbindlich sind die aktuellen Gesetzestexte auf fedlex.admin.ch und die Angaben des kantonalen Strassenverkehrsamts. Die offiziellen Prüfungsfragen sind nicht öffentlich. Die Fragen hier sind eigene Übungsfragen im gleichen Stil.
