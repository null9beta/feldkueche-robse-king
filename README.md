# Handoff: Website Feldküche Robse King

## Overview
Responsive One-Pager für „Feldküche Robse King“, Imbiss in Kremmen (Frühstück · Mittagstisch · Catering, Claim „TNT – Täglich neuer Topf“), plus drei Unterseiten: Impressum, Datenschutz, Allergene & Zusatzstoffe. Zielsprache Deutsch, Ansprache „ihr“.

## Repo-Aufbau
Dieser Ordner ist das komplette GitHub-Repo. `site/` ist die fertige, schlanke Website und wird als einziger Ordner veröffentlicht (`.github/workflows/pages.yml`). `docs/` enthält die Entscheidungen, `entwuerfe/` Varianten, `CLAUDE.md` die Regeln für Claude Code. Umzug und Pflege: `docs/09-pflege-mit-claude-code.md`.

## Fidelity
**High-fidelity.** Farben, Typografie, Abstände, Texte und Interaktionen sind final und sollen pixelgenau umgesetzt werden. Offen/Platzhalter: Gerichte-Fotos der Galerie, USt-IdNr., PDFs.

## Seiten

### index.html (One-Pager), Sektionen in Reihenfolge
1. **Header (sticky)**: Hintergrund `rgba(239,230,210,.94)` + `backdrop-filter: blur(8px)`, Unterkante 1px `#C8AE8A`. Links runder Logo-Badge 56px (`border-radius:50%`, `object-fit:cover`, Ring `0 0 0 2px #EFE6D2, 0 0 0 3px #C8AE8A`) + Schriftzug (IM Fell English SC 21px, `#7A2E25`; unter 480px ausgeblendet). Nav: Speisekarte (#wochenkarte), Über uns, Galerie, Catering, Kontakt; 17px/500, Padding 10px 12px, min. 44px hoch, Hover `bg #E2D3B3`, Text `#7A2E25`. Status-Pille (Pill, 1px `#C8AE8A`): Punkt 8px, grün `#5E6552` wenn geöffnet (Mo–Fr 7–14 Uhr), sonst `#b39b78`; Text „Jetzt geöffnet · bis 14 Uhr“ bzw. „Mo–Fr 7–14 Uhr“. **Unter 980px**: Nav ausgeblendet, Burger-Button 48×48 öffnet ein Panel unter dem Header (Links 24px IM Fell SC, je min. 48px, Trennlinie `#E2D3B3`); Klick auf einen Link schließt das Panel.
2. **Hero**: `min-height: min(86vh, 780px)`, Foto `assets/aussen-2.jpg` vollflächig, `object-fit:cover; object-position: 20% 40%`, Verlauf unten `linear-gradient(180deg, transparent 45%, rgba(30,27,23,.55))`. Unten links Pergament-Karte (`#EFE6D2`, max. 520px, Padding clamp(24px,4vw,40px), Schatten `0 20px 50px rgba(30,27,23,.35)`) mit 4 Ornament-Ecken (22px, 2px `#C8AE8A`, 8px vom Rand). Inhalt: Overline „Frühstück · Mittagstisch · Catering“ (15px/700, Laufweite .14em, uppercase, `#5E6552`), H1 „Feldküche Robse King“ (IM Fell SC, clamp(40px,6vw,64px), lh .98, `#7A2E25`), „TNT“ (Rye 34px) + „Täglich neuer Topf“ (20px/500), „Mo–Fr 7–14 Uhr · Berliner Chaussee 18a, Kremmen“. Buttons: primär „Zur Wochenkarte“ (bg `#7A2E25`, Text `#EFE6D2`, Hover `#1E1B17`), sekundär „Zur Speisekarte“ (#speisekarte) und „Anfahrt“ (je 2px Rahmen `#1E1B17`, Hover invertiert). Grid, eine Zeile, gap 8px; unter 560px 2 Spalten, primär über volle Breite. Hero-Buttons: 16px/700, Padding 12px 14px, nowrap, min. 48px, Radius 3px.
3. **Logo-Stempel**: Logo-Badge als rundes, um −9° gedrehtes Element, absolut an der Oberkante der Wochenkarte (`right: clamp(16px,6vw,96px)`, `top: -clamp(70px,9vw,120px)`, Breite clamp(130px,17vw,230px)), Pergament-Ring 6px, Ring 2px `#C8AE8A`, Schatten `0 14px 30px rgba(30,27,23,.4)`, `filter: sepia(.12)`. Rein dekorativ (`aria-hidden`).
4. **Wochenkarte „TNT – Täglich neuer Topf“** (#wochenkarte): Drei Farbvarianten im Prototyp (Tweak `weekTheme`), zuletzt gewählt: **„Dunkel, grüne Tage“**, also Sektion `#1E1B17`, Tageskarten `#5E6552`. Padding clamp(56px,9vw,112px) vertikal. Kopf: Overline „Wochenkarte · 21.–25.09.“, „TNT“ Rye clamp(56px,9vw,96px) + „Täglich neuer Topf“ IM Fell SC clamp(26px,3.4vw,40px). Button „↓ Wochenkarte als PDF“ → `downloads/wochenkarte.pdf` (bg `#EFE6D2`, Hover `#E2A21B`). Raster: ≥1100px 5 Spalten, 700–1099px `auto-fit minmax(260px,1fr)`, <700px eine Spalte; gap 14px. Tageskarte: Padding 22/20px, Radius 4px; Tag (IM Fell SC 28px), Datum 15px; Hauptgericht 19px/700 + Allergene 14px + Preis 20px/800; Trenner 1px; Alternative mit rundem „V“-Icon 26px (bg `#EFE6D2`, Text `#5E6552`), Typ-Label („vegan“/„vegetarisch“, 13px/700 uppercase), Name 17px, Preis 18px/700. **Heute** (per JS aus Wochentag): 2px Rahmen `#E2A21B`, bg `#4c5243`, Tagesname in `#E2A21B`, Badge „Heute“ (bg `#E2A21B`, Text `#1E1B17`, 14px/800 uppercase). Am Wochenende kein Badge. Fußzeile: „Alle Preise in Euro inkl. MwSt. Allergene & Zusatzstoffe → Legende“ (Link auf allergene.html).
5. **Speisekarte „Immer für euch da“** (#speisekarte): Kopf wie oben, H2 IM Fell SC clamp(40px,5.6vw,64px) `#7A2E25`, Button „↓ Speisekarte als PDF“ (Outline Ochsenblut) → `downloads/speisekarte.pdf`. Karte `#E2D3B3` mit Ornament-Ecken (26px, `#7A2E25` 50 % Deckkraft), Raster `auto-fit minmax(min(100%,420px),1fr)`. Spalte 1: Frühstück, Wurst & Brötchen; Spalte 2: Warme Küche, Getränke. Gruppentitel IM Fell SC 28px + Linie `#C8AE8A`. Zeile: Name 18px/500, Kürzel 13px `#6b5a43`, Preis 18px/700 tabular-nums rechts, Unterkante 1px gepunktet `#b39b78`.
6. **Über uns** (#ueber-uns): Trenner (Linie–Raute–Linie). Zweispaltig (`auto-fit minmax(400px,1fr)`): Text (Overline, H2 „Robse und die Feldküche“, drei Absätze 19px/1.6) + Foto Robert 4:5. Darunter Raum-Mosaik, Zeilenhöhe clamp(220px,24vw,320px): Tresen (2 Spalten breit), Gastraum, Riesen-Besteck, Eingang „Wurst + Fleisch“ (2 breit, Bild 27), Terrasse, Logo an der Wand; Bildunterschrift als dunkles Label unten links.
7. **Galerie „Aus dem Topf“** (#galerie), **aktuell ausgeblendet** (Schalter `showGallery`, bis Gerichte-Fotos vorliegen; Nav-Eintrag „Galerie“ entfällt dann ebenfalls, Catering-Sektion ohne oberes Padding): Sektion `#E2D3B3`, Raster `auto-fill minmax(260px,1fr)`, quadratische Platzhalter „Foto: Draufsicht, Holztisch, Tageslicht“ + Gerichtname 18px/700. Klick öffnet die Lightbox.
8. **Catering + Treuekarte** (#catering): Catering-Kachel `#5E6552` (2/3 Breite ab 980px): H2 „Der Topf kommt auch zu euch“, Text, Buttons „Anfragen per Telefon“ (tel:) und „Anfragen per E-Mail“ (mailto mit Betreff „Catering-Anfrage“). Treuekarte-Kachel `#C8AE8A`: 10 Holztäfelchen (5×2, 3:4, `#EDE0C4`, das erste mit „TNT“ in Rye), H3 „Treue-Bonuskarte“, „10 Stempel sammeln – Gratis-Getränk. Karte gibt’s an der Theke.“ Darüber liegt als „Stempel“ die Original-Karte (`assets/treuekarte.jpg`, quer), absolut unten rechts: `right:-18px; bottom:24px; width:min(92%,440px); transform:rotate(-10deg); transform-origin:100% 100%`, Schatten `0 10px 24px rgba(30,27,23,.35)`. Die Kachel hat unten zusätzlich 110px Padding.
9. **Öffnungszeiten & Anfahrt** (#anfahrt): links H2 „So findet ihr uns“, Zeiten als `<dl>`, Adresse, Zahlungsarten als Chips (min. 44px, bg `#FBF8F1`, Logos 22px hoch: Visa, Mastercard, Apple Pay, Google Pay; Bar/EC-Karte nur Text). Rechts statische Karten-Grafik 4:3 (`assets/karte-nah.svg`, selbst gerendert aus OpenStreetMap-Daten, keine externen Requests; Alternative `assets/karte-weit.svg`; Umschalter „Lageplan | Umgebung“ rechts unter der Karte, 32px hoch, 13px/600, aktiv `#5E6552` mit Text `#EFE6D2`, Standard „Lageplan“) mit Bildnachweis „Kartendaten © OpenStreetMap-Mitwirkende (ODbL)“ als Link auf openstreetmap.org/copyright + Button „Route planen →“ (Google-Maps-Link in neuem Tab, **kein Embed**).
10. **Kontakt + Social Media** (#kontakt): Sektion `#E2D3B3`, zweispaltig. Links H2 „Ruft an oder schreibt“, Telefon clamp(24px,3vw,34px)/700, E-Mail. Rechts Social-Links als Kacheln, alle genau 60px hoch (Raster `auto-fill minmax(230px,1fr)`, Icon 22px, Name 16px/700, Unterzeile 13px, „↗“): Instagram, Facebook, TikTok, WhatsApp-Kanal, Google-Bewertung (URLs in index.html).
11. **Footer** `#1E1B17`: Logo 96px, Adresse, Öffnungszeiten, Rechtliches (Impressum, Datenschutz, Allergene & Zusatzstoffe, Hinweis „Ohne Cookies · Anonyme Statistik“), Copyright-Zeile.

### impressum.html · datenschutz.html · allergene.html
Gemeinsamer Rahmen: schlanker Sticky-Header (Logo 52px + Schriftzug, Button „← Zur Startseite“ bzw. „← Zur Karte“), Inhalt max. 820px (Allergene 920px), Overline + H1 IM Fell SC clamp(44px,7vw,72px), Abschnitte mit H2 30px + Unterlinie `#C8AE8A`, Footer mit den drei Links (aktive Seite `#E2A21B`, `aria-current="page"`). Allergene: Legende der Kürzel: E Eier, M Milcherzeugnisse, G Getreide, S Senf, C Sellerie, B Soja, U Schwefeldioxid/Sulfite, T Sesam, N Nuss, Tabelle der 14 Hauptallergene nach LMIV Anhang II, Liste der kennzeichnungspflichtigen Zusatzstoffe. Datenschutz: Hosting über GitHub Pages, Webanalyse mit Umami Cloud (EU, 6 Monate Speicherdauer) inkl. Opt-out-Button (`localStorage["umami.disabled"]`).

## Wochenwechsel & Vorschau
- PDFs heißen `downloads/wochenkarte_kwNN.pdf` (flacher Ordner, KW im Dateinamen).
- Eine Datei pro Woche: `data/wochen/JJJJ-kwNN.json` (Format in `docs/09`). Die Seite berechnet die Kalenderwoche und lädt die Datei selbst. **Ab Freitag 14 Uhr** und am Wochenende gilt die Folgewoche als aktuell: Die Karte zeigt dann die neue KW, und „Heute“ wird erst ab Montag markiert.
- Gibt es eine Woche nach der aktuellen, erscheint neben „Wochenkarte als PDF“ ein zweiter Button „Nächste Woche (KW NN)“ (Outline) auf deren PDF. Ohne Folgewoche entfällt er.
- Optionales drittes Gericht pro Tag als **Highlight** (Label senfgelb, uppercase), direkt unter dem Hauptgericht. Die vegetarische/vegane Alternative steht immer unten in der Karte; optional mit Zusatz-Zeile (z. B. „+ Bocki 8,50 €“, JSON-Feld `alternative.zusatz`).

## Interactions & Behavior
- Anker-Navigation mit `scroll-behavior: smooth`, `scroll-padding-top: 84px` (wegen Sticky-Header).
- „Heute“-Hervorhebung und Geöffnet-Status: clientseitig aus `new Date()`.
- Lightbox: `role="dialog"`, Pfeile ←/→ blättern, Esc oder Klick auf den Hintergrund schließt. Beim Umsetzen Fokus in den Dialog setzen und beim Schließen zurückgeben.
- Kein Cookie-Banner (keine Cookies, Umami ohne Einwilligung). Footer-Link „Ohne Cookies · Anonyme Statistik“ → datenschutz.html#statistik.
- Fokus: `outline: 3px solid #E2A21B; outline-offset: 3px` für alle `:focus-visible`.
- Hover-Übergänge: keine Animationen, nur Farbwechsel.

## State
`menuOpen` (Burger), `lightboxIndex | null`, `mapView` ('Nah' | 'Weit'). Wochenkarte aus `site/data/wochen/*.json` (Preise als Zahl, Ausgabe deutsch formatiert „7,90“, Allergene als Array, im HTML mit „, “ verbunden).

## Design Tokens
Farben:
- Pergament `#EFE6D2` (Haupthintergrund) · Pergament dunkel `#E2D3B3` (Flächen)
- Ochsenblut `#7A2E25` (Headlines, Primär-Buttons, Links)
- Tafelschwarz `#1E1B17` (Text, dunkle Sektionen) · Feldgrün `#5E6552` (Catering, Tageskarten, Overlines)
- Senfgelb `#E2A21B` (nur „Heute“, Hover, Fokus) · Eiche `#C8AE8A` (Linien, Ornamente, Treuekarte)
- Hilfstöne: Sekundärtext `#5a5044`, Kürzel `#6b5a43`, Punktlinie `#b39b78`, Chip-Hintergrund `#FBF8F1`, heutige Karte `#4c5243`, Footer-Linie `#3a352e`, Footer-Klein `#a39883`

Typografie (lokal gehostet in `assets/fonts/`, woff2, `font-display: swap`):
- Display: **IM Fell English SC** 400 (H1 64 / H2 64 / H3 28–32 / Tag 28)
- Plakativ, nur „TNT“: **Rye** 400
- Fließtext: **Alegreya Sans** 400/500/700/800, Basis 18px/1.5, Lesetext 19px/1.6
- Overline: 15px/700, letter-spacing .14em, uppercase

Layout: Container max. 1280px, seitliches Padding `clamp(16px,4vw,40px)`; Sektions-Padding `clamp(56px,9vw,112px)`. Radius 2–4px (Pills 999px). Schatten nur Hero-Karte, Stempel. Hintergrund: dezente Papier-Textur (SVG feTurbulence, ca. 7 % Deckkraft), abschaltbar.
Touch-Ziele min. 44px, Buttons 48px. Kontraste auf WCAG AA geprüft.

## Assets (`site/assets/`)
- `aussen-2.jpg`: Hero, Außenansicht ohne Stromkasten (Bild 39)
- `logo.jpg`: Logo-Badge (36)
- `treuekarte.jpg`: Original-Treuekarte (Flyer 2), um 90° gedreht, rund beschnitten verwendet
- `robert.jpg` (1), `gastraum.jpg` (32), `tresen.jpg` (15), `logo-wand.jpg` (20), `besteck.jpg` (11), `terrasse.jpg` (22), `eingang.jpg` (27)
- `icons/*.svg`: Marken-Icons von Simple Icons (CC0). Für die Veröffentlichung die offiziellen Badges aus den Brand-Kits von Apple Pay, Google Pay, Visa und Mastercard verwenden und deren Nutzungsregeln beachten.
- Alle Fotos vor dem Livegang auf WebP/AVIF in 2–3 Breiten umwandeln (`srcset`) und `loading="lazy"` unterhalb des Heros setzen; die JPGs sind bereits verkleinert (max. 2000px, Qualität 82).
- `downloads/`: hier `speisekarte.pdf` und `wochenkarte_kwNN.pdf` ablegen. Alle Links sind **relativ** (`downloads/…`, `assets/…`, `impressum.html`), damit die Seite auch in einem Unterpfad läuft, z. B. GitHub Pages unter `/feldkueche-robse-king/`. Keine Pfade mit führendem `/` verwenden.

## Files
- `site/index.html`, `site/impressum.html`, `site/datenschutz.html`, `site/allergene.html`: Produktionsseiten
- `site/assets/css/`, `site/assets/js/`, `site/assets/fonts/`: Styles, Skript, Schriften
- `site/data/wochen/JJJJ-kwNN.json`: Wochenkarten, eine Datei pro Woche
- `site/data/speisekarte.json`: Speisekarte als Daten (Referenz; die Seite zeigt die Speisekarte direkt aus dem HTML)
- `site/assets/`: Bilder und Icons
- `docs/`: Entscheidungen und Pflege-Doku als Markdown (Einstieg `docs/README.md`)

## SEO
`site/robots.txt`, `site/sitemap.xml`; alle Seiten `index, follow` mit Title, Description, Canonical, OG-Tags; Startseite mit JSON-LD `Restaurant`. Details: `docs/08-seo-indexierung.md`.

## Umami Analytics
- Script im `<head>` aller vier Seiten: `<script defer src="https://cloud.umami.is/script.js" data-website-id="f92c701f-8dc9-4225-9aec-14ad61744962" data-domains="feldkueche-robseking.de,www.feldkueche-robseking.de,xn--feldkche-robseking-q6b.de,www.xn--feldkche-robseking-q6b.de"></script>` (zählt nur auf den echten Domains)
- Klick-Events per `data-umami-event`: Header: Logo, Nav: / Nav mobil: <Menüpunkt>, Hero: Wochenkarte/Speisekarte/Anfahrt, Allergene-Legende: Wochenkarte/Speisekarte, Footer: Anruf/Impressum/Datenschutz/Allergene/Ohne Cookies, Download Wochenkarte (+ `data-umami-event-kw`), Download Wochenkarte nächste Woche, Download Speisekarte, Catering: Anruf/E-Mail, Kontakt: Anruf/E-Mail, Route planen, Karte: Umgebung, Social: Instagram/Facebook/TikTok/WhatsApp/Google-Bewertung.
- Sektionen: IntersectionObserver (rootMargin `0px 0px -50% 0px`) sendet einmal pro Seitenaufruf `umami.track("Sektion: …")` für Wochenkarte, Speisekarte, Über uns, Galerie, Catering & Treuekarte, Anfahrt, Kontakt & Social Media.
