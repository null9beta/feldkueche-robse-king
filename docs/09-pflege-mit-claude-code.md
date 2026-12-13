# Pflege mit Claude Code

Stand: 13.12.2026

## Entscheidungen
- **Seite ist schlankes statisches HTML** (seit 13.12.2026): vier `.html`-Dateien, ein Stylesheet, ein Skript, Schriften lokal. Kein Bündeln, kein Ladebildschirm, keine `.dc.html`-Links. Begründung: Die früheren Export-Regeln brauchten Werkzeuge, die es außerhalb dieses Design-Projekts nicht gibt. Ohne Bündeln entfallen sie ganz.
- **Repo-Aufbau:** `site/` (Website) · `docs/` (Entscheidungen) · `entwuerfe/` (Varianten) · `CLAUDE.md` (Regeln für Claude Code) · `.github/workflows/pages.yml`. **Nur `site/` wird veröffentlicht.** Begründung: `docs/` soll nicht im Web abrufbar sein.
- **Gepflegt wird mit Claude Code** (Desktop-App, Bereich „Code“, oder im Browser), direkt im GitHub-Repo. Begründung: Claude Code liest `CLAUDE.md` und `docs/`, legt Dateien an und committet selbst. Ein Claude-Projekt im Chat kann das Repo nur lesen, nicht schreiben.
- **Kein Artifact.** Artifacts sind Einzeldatei-Vorschauen im Chat, ohne Verbindung zum Repo und ohne Hosting. Jede Änderung müsste von Hand zurückkopiert werden.
- **Varianten statt Tweaks:** Claude Code baut Varianten als eigene Dateien in `entwuerfe/` (Regeln in `CLAUDE.md`). Nach der Wahl wird die Variante in `site/` übernommen.
- **Eine Datei pro Woche:** `site/data/wochen/JJJJ-kwNN.json`. Die Startseite berechnet die Kalenderwoche und lädt die passende Datei (plus Folgewoche für „Nächste Woche“). Fehlt sie, zeigt die Seite die letzte vorhandene Woche (bis 4 Wochen zurück), sonst „Die neue Wochenkarte folgt in Kürze“.

## Umzug (einmalig)
1. Inhalt von `design_handoff_robse_king/` (inkl. versteckter Ordner `.github/`) ins Repo legen, alte Dateien im Repo-Hauptordner löschen (alte `index.html` usw., `data/wochenkarte.json`).
2. GitHub → Repo → Settings → Pages → „Build and deployment“ → Source: **GitHub Actions**.
3. Unter Settings → Pages die eigene Domain `www.feldkueche-robseking.de` erneut eintragen und „Enforce HTTPS“ prüfen. Die alte Datei `CNAME` im Repo-Hauptordner kann gelöscht werden: Beim Veröffentlichen über GitHub Actions wird sie ignoriert, die Domain gilt nur über die Einstellung.
4. Committen. Unter „Actions“ läuft „Seite veröffentlichen“; nach 1–2 Minuten ist die Seite live. Prüfen: Startseite, Wochenkarte, `…/docs/README.md` muss 404 liefern.
5. Claude Code öffnen (Desktop-App → Code), Repo verbinden bzw. lokal klonen.

## Ablauf pro Woche
1. PDF ins Repo legen: `site/downloads/` (lokal in den Ordner ziehen oder auf GitHub hochladen).
2. In Claude Code: „Neue Wochenkarte“.
3. Claude zeigt die Woche und Unklarheiten. Prüfen, „OK“.
4. Claude committet und pusht. GitHub veröffentlicht automatisch.

## Design- oder Tracking-Änderungen
- Direkt in Claude Code beschreiben, z. B. „Neuer Bereich Weihnachtsessen unter der Wochenkarte, 3 Varianten“.
- Claude legt Varianten in `entwuerfe/` an, Vorschau über den lokalen Server (siehe `CLAUDE.md`).
- Nach der Wahl: Übernahme in `site/`, Eintrag in `docs/`, Commit.

## Dateiformat `site/data/wochen/JJJJ-kwNN.json`
```json
{
  "kw": 51,
  "jahr": 2026,
  "montag": "2026-12-14",
  "woche": "14.–18.12.",
  "pdf": "downloads/wochenkarte_kw51.pdf",
  "tage": [
    {
      "tag": "Montag",
      "datum": "2026-12-14",
      "haupt": { "name": "Gänsekeule mit Rotkohl und Grünkohl", "allergene": ["S", "M", "G"], "preis": 21.9 },
      "extra": [
        { "label": "Alternative", "name": "Kassler mit Grünkohl und Bratkartoffeln", "allergene": [], "preis": 9.5 },
        { "label": "Eintopf", "name": "Erbseneintopf", "allergene": ["C"], "preis": 6.5,
          "zusatz": { "name": "+ Bocki", "allergene": ["S", "C"], "preis": 8.5 } }
      ],
      "alternative": null
    }
  ]
}
```
- `kw`/`jahr` nach ISO-Kalenderwoche, `montag` als JJJJ-MM-TT. Dateiname passend (`2026-kw51.json`, KW zweistellig).
- `pdf` relativ zu `site/` (also `downloads/…`, ohne `site/`).
- Preise als Zahl mit Punkt (`9.5`), Allergene als Liste von Kürzeln.
- `haupt.label` optional („vegetarisch“, „Highlight“).
- `extra`: immer eine Liste (auch `[]`). Labels: „Alternative“, „Eintopf“, „Suppe“, „Highlight“.
- `alternative`: nur bei Blatt-Symbol in der PDF, sonst `null`. Format `{ "typ": "vegetarisch"|"vegan", "name", "allergene", "preis", "zusatz"? }`.
- Allergen-Kürzel: E Eier, M Milch, G Getreide, S Senf, C Sellerie, B Soja, U Sulfite, T Sesam, N Nuss.

## Öffnungszeiten ändern
Alle Stellen: Header-Status, Hero, Hinweis-Leiste, Anfahrt, Footer, `meta description`/OG, JSON-LD `openingHoursSpecification` und `site/assets/js/main.js` (Geöffnet-Status, Wochenwechsel Freitag 14 Uhr).

## Lokal testen
Die Wochenkarte wird per `fetch` geladen und erscheint nicht beim Öffnen per Doppelklick (`file://`). `python3 -m http.server 8000` im Repo-Hauptordner, dann http://localhost:8000/site/.
