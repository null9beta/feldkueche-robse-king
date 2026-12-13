# Regeln für Claude Code · Website Feldküche Robse King

## Aufbau
- `site/` ist die Website. Nur dieser Ordner wird veröffentlicht (GitHub Actions → GitHub Pages, `.github/workflows/pages.yml`).
- `docs/` enthält alle Entscheidungen (Einstieg `docs/README.md`). Vor jeder Änderung die passende Datei lesen.
- `entwuerfe/` enthält Varianten zum Vergleichen. Wird nicht veröffentlicht.
- Schlichtes HTML/CSS/JS: `site/assets/css/style.css`, `site/assets/js/main.js`. Kein Framework, kein Build-Schritt, kein Bündeln.

## Feste Regeln
- Links immer relativ und immer auf `*.html` (nie `.dc.html`, nie führendes `/`).
- Öffnungszeiten Mo–Fr 7–14 Uhr. Bei Änderung alle Stellen anpassen (siehe `docs/09`).
- Jeder Link der Startseite hat `data-umami-event` (Namen siehe `docs/05-analytics.md`). Neue Links bekommen ein Event, neue Events werden in `docs/05` ergänzt.
- Meta-Tags, Canonical, OG und JSON-LD stehen direkt im `<head>` (siehe `docs/08`).
- Schriften nur lokal aus `site/assets/fonts/`. Keine externen Requests außer Umami.
- Neue Entscheidungen in der passenden `docs/*.md` festhalten (Format: Entscheidung · Begründung) und `docs/README.md` (Stand, aktuelle KW) aktualisieren.

## Neue Wochenkarte
Auslöser: „Neue Wochenkarte“ oder eine neue PDF in `site/downloads/`.
1. PDF finden bzw. nach `site/downloads/wochenkarte_kwNN.pdf` umbenennen (KW zweistellig, ISO-Kalenderwoche).
2. PDF vollständig lesen (oft ein Bild ohne Textebene). Gerichte, Allergene, Preise 1:1 übernehmen. Regeln und Sonderfälle: `docs/06-pflege-wochenkarte.md`.
3. `site/data/wochen/JJJJ-kwNN.json` anlegen, Format: `docs/09-pflege-mit-claude-code.md`. Vorhandene Wochen nicht ändern.
4. Prüfen: gültiges JSON, Dateiname = `jahr`/`kw`, `montag` ist ein Montag, 5 Tage (oder so viele wie in der PDF), `pdf`-Pfad existiert.
5. Mir die Woche kurz als Liste zeigen plus „Unklar/abweichend“ (fehlende Allergene, Tippfehler, neue Sonderfälle).
6. Nach meinem OK: neuen Sonderfall in `docs/06` ergänzen, `docs/README.md` (aktuelle KW) aktualisieren, committen („Wochenkarte KW NN“) und pushen.

## Varianten (statt „Tweaks“)
Auslöser: „Mach mir 2–3 Varianten für …“.
- Je Variante eine Kopie der betroffenen Seite in `entwuerfe/<thema>/variante-a.html` usw.
- In jede Kopie direkt nach `<head>` einfügen: `<base href="../../site/">`, damit Bilder, CSS, JS und Daten aus `site/` geladen werden.
- Zusätzliche Styles der Variante in einem `<style>`-Block in der Kopie, nicht in `site/assets/css/style.css`.
- Eine Übersicht `entwuerfe/<thema>/index.html` mit Links auf die Varianten anlegen.
- Erst nach meiner Wahl die gewählte Variante in `site/` übernehmen, Entscheidung in `docs/` festhalten, Entwurfsordner löschen oder liegen lassen (fragen).

## Vorschau
`python3 -m http.server 8000` im Repo-Hauptordner starten.
- Seite: http://localhost:8000/site/
- Entwürfe: http://localhost:8000/entwuerfe/
