# CarTheory – Autoprüfung Schweiz 🇨🇭

Lern-App für die **Basistheorieprüfung Kategorie B** in der Schweiz. Sie läuft im Browser, auch auf dem Handy, und nach dem ersten Laden auch offline (PWA).

## Funktionen
- **Lernen**: 14 Kapitel mit der Theorie, vom Weg zum Führerausweis über Vortritt, Signale, Parkieren und Autobahn bis zu Bussen und Administrativmassnahmen
- **Üben**: 191 Fragen im Prüfungsstil (3 Antworten, davon 1 oder 2 richtig), mit sofortiger Lösung und Erklärung
- **Fehler wiederholen**: Falsch beantwortete Fragen kommen automatisch wieder
- **Prüfungssimulation**: 50 Fragen, 45 Minuten, 150 Punkte, bestanden ab 135, mit Auswertung pro Kapitel
- **Signal-Trainer**: 30 Schweizer Signale mit Erklärung und Quiz
- **Anhalteweg-Rechner**
- Der Fortschritt wird lokal im Browser gespeichert

## Starten
Kein Build nötig. Lokal einen Webserver starten:

```bash
python3 -m http.server 8000
```

Dann <http://localhost:8000> öffnen. Für die Nutzung auf dem Handy kann der Ordner z.B. mit GitHub Pages veröffentlicht und dort «Zum Home-Bildschirm hinzufügen» gewählt werden.

## Hinweis
Inoffizielles Lernhilfsmittel. Die Inhalte beruhen auf dem Schweizer Strassenverkehrsrecht (SVG, VRV, SSV, VZV). Verbindlich sind die aktuellen Gesetzestexte auf fedlex.admin.ch und die Angaben des kantonalen Strassenverkehrsamts. Die offiziellen Prüfungsfragen sind nicht öffentlich. Die Fragen hier sind eigene Übungsfragen im gleichen Stil.
