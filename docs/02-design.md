# Design

Stil: rustikal-militärische Feldküche, Pergament/Holz, aber klar und gut lesbar. Keine Animationen, nur Farbwechsel bei Hover.

## Farben
| Token | Hex | Einsatz |
|---|---|---|
| Pergament | `#EFE6D2` | Haupthintergrund |
| Pergament dunkel | `#E2D3B3` | Flächen, Kontakt-Sektion |
| Ochsenblut | `#7A2E25` | Headlines, Primär-Buttons, Links |
| Tafelschwarz | `#1E1B17` | Text, dunkle Sektionen, Footer |
| Feldgrün | `#5E6552` | Tageskarten, Catering, Overlines, aktive Umschalter |
| Senfgelb | `#E2A21B` | **nur** „Heute“, Hover, Fokus |
| Eiche | `#C8AE8A` | Linien, Ornamente, Treuekarte |

Hilfstöne: Sekundärtext `#5a5044`, Kürzel `#6b5a43`, Punktlinie `#b39b78`, Chips `#FBF8F1`, heutige Karte `#4c5243`.

## Typografie
- **IM Fell English SC**: Display (H1, H2, Tagesnamen, Schriftzug).
- **Rye**: ausschließlich „TNT“.
- **Alegreya Sans** 400/500/700/800: Fließtext, Basis 18px/1.5, Lesetext 19px/1.6.
- Overline: 15px/700, Laufweite .14em, uppercase.
- Fonts selbst hosten (woff2, `font-display: swap`), keine Google-Fonts-Requests im Livebetrieb.

## Favicon
- **Variante 1a „TNT dunkel“** (gewählt 11.10.2026): „TNT“ in Rye, Senfgelb `#E2A21B` auf rundem Tafelschwarz `#1E1B17`, ab 48px Ring in Eiche `#C8AE8A`. Das detailreiche Logo war bei 16px nicht erkennbar; „TNT“ ist der Claim und bleibt im Tab lesbar.
- **Verworfen:** Original-Logo (zu detailreich), RK-Monogramm, Logo-Ausschnitt (unscharf). Vergleich: `Favicon Varianten.dc.html`.
- **Dateien:** `favicon.ico` (16/32/48, im Root), `assets/favicon/favicon-16|32|48.png`, `apple-touch-icon.png` (180px, quadratisch vollflächig schwarz, da iOS Transparenz füllt), `icon-192.png`, `icon-512.png`, `site.webmanifest` (Theme `#1E1B17`).

## Entscheidungen
- **Wochenkarte-Theme „Dunkel, grüne Tage“**: Sektion `#1E1B17`, Tageskarten `#5E6552`. Stärkster Kontrast zum hellen Rest, Wochenkarte als visueller Anker.
- **Heute-Karte**: 2px Rahmen Senfgelb, Badge „Heute“. Senfgelb bleibt dadurch Signalfarbe.
- **Logo-Stempel** (−9° gedreht) an der Oberkante der Wochenkarte, rein dekorativ.
- **Ornament-Ecken** an Hero-Karte und Speisekarte als wiederkehrendes Motiv.
- **Karten-Umschalter „Lageplan | Umgebung“** in Feldgrün (aktiv), Standard „Lageplan“.
- **Barrierefreiheit**: Touch-Ziele min. 44px, Buttons 48px, Fokus `3px solid #E2A21B`, Kontraste WCAG AA.
- **Responsive**: Nav ab <980px als Burger; Wochenkarte 5 Spalten ≥1100px, sonst auto-fit / 1 Spalte.

Detaillierte Maße je Sektion: `design_handoff_robse_king/README.md`.


## Hinweis „Telefonisch vorbestellen“ (12.10.2026)

**Entscheidung:** Der Hinweis für Selbstabholer sitzt oben im Hero, Variante per Tweak „Vorbestellen-Hinweis“ wählbar: *Aus* (bisheriger Stand), *Stempel* (runder Gummistempel an der Hero-Karte, ganz anklickbar), *Leiste* (dunkle Zeile unter dem Header), *Bon* (angeklebter Bestellzettel rechts neben der Hero-Karte, unter 900 px mit Abstand unter der Karte statt darin). Vorauswahl: Bon (vom Kunden gewählt). Text: „Ruft gerne an und bestellt vor. Wenn ihr kommt, ist alles fertig.“ (doppeltes „vor“ vermieden). · **Begründung:** Greift die Stempel-Optik der Treuekarte auf. · **Entschieden (Stand 13.12.2026):** Live ist die Variante *Bon*; im schlanken Neubau gibt es keinen Tweak mehr, die anderen Varianten sind nicht eingebaut.

**Entscheidung:** Jede Variante ist ein `tel:`-Link mit eigenem Umami-Event (`Hinweis: Anruf (Stempel|Leiste|Bon)`), alle mit `data-nosnippet`. · **Begründung:** Vergleichbar machen, ob der Hinweis Anrufe bringt; Google-Snippet bleibt sauber.


## Hinweis „Geänderte Öffnungszeiten“ (08.11.2026)

**Entscheidung:** Seit 01.11.2026 Mo–Fr 7–14 Uhr statt 6–14 Uhr. Überall umgestellt (Hero, Status-Pille inkl. Logik, Kontakt, Meta-Beschreibung, JSON-LD). Oben eine weinrote Leiste unter dem Header mit „NEU“-Stempel, alte Zeit durchgestrichen; im Kontakt ein Stempel „neu seit 01.11.“. Leiste per Tweak „Hinweise → hoursNotice“ abschaltbar. · **Begründung:** Stammkunden, die um 6 Uhr kommen, sollen die Änderung sofort sehen. Die Leiste ist bewusst nicht `data-nosnippet`, damit Google die neue Zeit übernehmen kann.

**Entscheidung (13.12.2026):** Leiste oben und Kontakt-Stempel „neu seit 01.11.“ entfernt, samt CSS (`.notice`, `.since`). Öffnungszeiten bleiben überall Mo–Fr 7–14 Uhr. · **Begründung:** Die Umstellung ist sechs Wochen her; Stammkunden kennen die neue Zeit, der Hinweis wäre nur noch Ballast.

## Winterpause 2026/27 (22.12.2026)

**Entscheidung:** Über Weihnachten und Neujahr (Essensverkauf wieder ab Mo 04.01.2027, Wurstverkauf erst im Frühling) zeigt die Startseite statt der Wochenkarte einen Winterpause-Bereich: „Frohe Feste und einen guten Rutsch!“, Dank-Text, Gruß vom Team und ein Aushang (Frühstück & Mittagstisch ab 4. Januar Mo–Fr 7–14 Uhr, Wurstverkauf im Frühling, WhatsApp-Kanal). Dazu die rote Leiste unter dem Header (Look wie beim Öffnungszeiten-Hinweis, Stempel „Pause“, Link „Mehr erfahren →“), Status-Pille „Winterpause · ab 4. Januar wieder da“, Hero-Button „Infos zur Winterpause“ und leise rieselnder Schnee in Hero und Winterpause-Bereich (aus bei „Bewegung reduzieren“). · **Begründung:** Ohne Datei für KW 52 hätte die Seite die alte KW 51 als aktuell gezeigt (Rückgriff bis 4 Wochen). So sieht man sofort, dass geschlossen ist, und bekommt einen Dank zum Jahresende.

**Entscheidung:** Der Bestell-Bon bleibt sichtbar, bekommt aber „ab 4. Januar“, den Text „Gerade machen wir Winterpause. Ab Montag, 4. Januar könnt ihr wieder anrufen und vorbestellen.“ und einen Stempel „Winterpause – bis 3. Januar“ über der Telefonnummer; die Nummer ist dann kein `tel:`-Link. · **Begründung:** Das Design bleibt erkennbar, aber niemand ruft ins Leere an.

**Entscheidung:** Alles wird per JavaScript bis zum Datum in `data-bis` an `#wk-pause` (`2027-01-04`, erster Öffnungstag) eingeschaltet und endet danach von selbst; dann lädt die Seite wieder die Wochenkarte. Markup steht `hidden` in `index.html`, Styles am Ende von `style.css`, Logik in `main.js`. · **Begründung:** Kein manuelles Zurückbauen am 4. Januar nötig. Für die nächste Pause: `data-bis` und die Datums-Texte (HTML und `main.js`) anpassen. Der Entwurf `entwuerfe/winterpause/` bleibt als Vorlage im Repo.

