# PulseNews

PulseNews ist eine moderne News-Webseite mit Kategorien, Quellenhinweisen, Werbeplatzhaltern und einer kleinen Serverless-API für RSS-Feeds.

## Projektstruktur

- `index.html`: Startseite mit Top-News.
- `sport/`, `wirtschaft/`, `technologie/`, `mode/`, `allgemein/`: Kategorie-Seiten.
- `impressum/`, `datenschutz/`, `quellen/`: rechtliche Platzhalterseiten und Quellenhinweise.
- `styles.css`: Design und responsive Layouts.
- `script.js`: lädt News über `/api/news`, rendert Karten und nutzt lokale Demo-Daten als Fallback.
- `newsSources.js`: zentrale Liste der RSS/API-Quellen.
- `lib/newsService.js`: ruft RSS-Feeds ab, kategorisiert, dedupliziert und erstellt kurze eigene Zusammenfassungen.
- `api/news.js`: Vercel Serverless Function.
- `netlify/functions/news.js`: Netlify Function.
- `vercel.json` und `netlify.toml`: Hosting-Konfiguration.

## Lokal starten

1. Node.js installieren.
2. Abhängigkeiten installieren:

```bash
npm install
```

3. Lokal mit Vercel starten:

```bash
npm run dev
```

4. Im Browser öffnen:

```text
http://localhost:3000
```

Ohne lokalen Server kann die statische HTML-Datei geöffnet werden, dann werden aber nur Demo-News angezeigt, weil `/api/news` nicht verfügbar ist.

## Deployment mit Vercel

1. Projekt in ein GitHub-Repository laden.
2. Bei Vercel einloggen.
3. "Add New Project" wählen und das Repository importieren.
4. Framework Preset auf "Other" lassen.
5. Build Command: `npm run build`.
6. Output Directory: leer lassen oder `.` verwenden.
7. Deploy klicken.

Vercel erkennt `api/news.js` automatisch als Serverless Function. Die News-API ist dann unter `/api/news` erreichbar.

## Deployment mit Netlify

1. Projekt in ein GitHub-Repository laden.
2. Bei Netlify "Add new site" wählen.
3. Repository verbinden.
4. Build Command: `npm run build`.
5. Publish directory: `.`.
6. Deploy klicken.

Netlify nutzt `netlify/functions/news.js`. Die Weiterleitung `/api/news` ist in `netlify.toml` vorbereitet.

## Rechtliche Arbeitsweise

- Keine Volltexte übernehmen.
- Keine Paywalls umgehen.
- Keine Bilder aus RSS-Feeds übernehmen, außer die Quelle erlaubt das ausdrücklich.
- Immer Quelle, Datum und Link zum Originalartikel anzeigen.
- Vor kommerzieller Nutzung die Bedingungen jeder Quelle prüfen.
- Impressum und Datenschutz vor Veröffentlichung mit echten Angaben ergänzen.

## Quellen erweitern

Neue Quellen werden in `newsSources.js` ergänzt:

```js
{
  id: "beispiel-quelle",
  name: "Beispiel Verlag",
  category: "wirtschaft",
  type: "rss",
  url: "https://example.com/feed.xml",
  rightsNote: "Nutzungsbedingungen vor Livegang prüfen."
}
```

Unterstützte Kategorien sind `allgemein`, `sport`, `wirtschaft`, `technologie` und `mode`.
