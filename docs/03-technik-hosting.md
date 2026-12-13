# Technik & Hosting

## Entscheidungen
- **Statisches HTML/CSS + minimales Vanilla-JS**, kein Framework. Günstig, schnell, wartungsarm.
- **Hosting: GitHub Pages.** Kostenlos, versioniert, kein Server. Im Datenschutz dokumentiert.
- **Veröffentlicht wird nur `site/`** (seit 13.12.2026) über GitHub Actions (`.github/workflows/pages.yml`, Pages-Quelle „GitHub Actions“). `docs/`, `entwuerfe/` und `CLAUDE.md` liegen im Repo, sind aber nicht im Web abrufbar. Die eigene Domain steht nur in Settings → Pages; eine Datei `CNAME` wird bei diesem Verfahren ignoriert und ist nicht nötig.
- **Domains:** `feldkueche-robseking.de` und `feldküche-robseking.de` (Punycode `xn--feldkche-robseking-q6b.de`), jeweils mit/ohne `www`. Hauptadresse: `https://www.feldkueche-robseking.de/`.
- **Nur relative Pfade** (`assets/…`, `downloads/…`, `impressum.html`). Seite läuft auch unter einem Unterpfad (z. B. `/feldkueche-robse-king/`).
- **Wochenkarte als JSON, eine Datei pro Woche** (`data/wochen/JJJJ-kwNN.json`, seit 13.12.2026; vorher eine Sammeldatei `data/wochenkarte.json`). Preise als Zahl, Ausgabe deutsch formatiert („7,90“). Speisekarte steht direkt im HTML; `data/speisekarte.json` ist nur Referenz.
- **Schriften lokal** (`assets/fonts/*.woff2`, latin, `font-display: swap`), keine Verbindung zu Google Fonts. Passt zur Datenschutzerklärung (Abschnitt 6).
- **Karten als statische SVGs** (`assets/karte-nah.svg`, `assets/karte-weit.svg`), selbst aus OpenStreetMap-Daten gerendert. Keine externen Requests, keine Abhängigkeit.
- **„Route planen“ als Link** zu Google Maps (neuer Tab), kein Embed.
- **Bilder**: JPG max. 2000px, Q82, bleibt als Rückfall (und für `og:image`/JSON-LD).
- **AVIF/WebP mit `srcset` (13.12.2026):** Jedes Foto steht in `<picture>` mit `<source type="image/avif">`, `<source type="image/webp">` und dem JPG als `<img>`. Dateien `assets/<name>-<breite>.avif|webp` (AVIF `avifenc -q 60`, WebP `cwebp -q 80`). Breiten: Originalbreite, bei Bildern über 900 px zusätzlich 640; Logo 240/480; Treuekarte 480/960/1400. `sizes` passend zur Anzeigegröße, `width`/`height` am `<img>` gegen Layout-Sprünge. CSS: `picture{display:contents}`, Kind-Selektoren als `.hero>picture>img` bzw. `.treue>picture>img`. `loading="lazy"` unterhalb des Heros. · **Begründung:** Spart rund 40–80 % Datenmenge, vor allem am Handy; ohne Build-Schritt, das JPG bleibt für alte Browser. Neues Bild: beide Formate in denselben Breiten erzeugen und genauso einbinden.

- **Schlanker Neubau statt Bündeln (13.12.2026):** Die vier Seiten sind normales HTML mit `assets/css/style.css` und `assets/js/main.js`. Die früheren Export-Regeln (Ladebildschirm neutralisieren, `.dc.html`-Links ersetzen, Meta-Block in den äußeren `<head>`) entfallen, weil nichts mehr gebündelt wird. Die Links zeigen direkt auf `*.html`, die Meta-Tags stehen direkt im `<head>`.

- **Build-Hinweis „Node.js 20 is deprecated … actions/upload-artifact@v4“** (11.10.2026): Warnung aus GitHubs eigenem Pages-Workflow (`pages-build-deployment`), kein Fehler. Keine Aktion nötig, GitHub aktualisiert die Action selbst. Seit 13.12.2026 gibt es einen eigenen Workflow (`pages.yml`) mit aktuellen Action-Versionen (checkout v6, configure-pages v5, upload-pages-artifact v5, deploy-pages v5). Bei neuen Warnungen dort die Versionen anheben.

- **`data-dc-tpl`-Attribute bleiben** (12.10.2026): Sie stehen nicht in den exportierten Dateien, sondern werden erst im Browser beim Aufbau der Seite vom Darstellungs-Skript gesetzt (Zuordnung für den Editor). Für Besucher, Funktion und SEO ohne Wirkung. Entfernen hieße das Skript im Bundle umzubauen oder nach jedem Neuzeichnen per Skript zu putzen, beides Risiko ohne Nutzen. Seit dem schlanken Neubau (13.12.2026) gibt es sie nicht mehr.

## Struktur
```
Repo:  site/  docs/  entwuerfe/  CLAUDE.md  .github/workflows/pages.yml

site/:
index.html  impressum.html  datenschutz.html  allergene.html
assets/        Fotos, Logo, Karten-SVGs, icons/, css/, js/, fonts/
data/wochen/   JJJJ-kwNN.json (eine Datei pro Woche)
data/          speisekarte.json (Referenz)
downloads/     speisekarte.pdf, wochenkarte_kwNN.pdf
robots.txt  sitemap.xml  favicon.ico
assets/favicon/  PNG-Icons, apple-touch-icon, site.webmanifest
```

## Projektdateien (Design)
- `index.dc.html`, `impressum.dc.html`, `datenschutz.dc.html`, `allergene.dc.html`: Design-Vorlagen (Archiv). Werden für die Wochenpflege nicht mehr angefasst.
- `design_handoff_robse_king/`: **das Repo** (Inhalt 1:1 ins GitHub-Repo). `site/` ist die Produktionsseite.
- Lokal testen: siehe 09 („Lokal testen“).
