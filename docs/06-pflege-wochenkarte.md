# Pflege: Wochenkarte

## Entscheidungen
- **PDF-Benennung:** `downloads/wochenkarte_kwNN.pdf` (flacher Ordner, KW zweistellig). Alte PDFs bleiben liegen.
- **Eine Datei pro Woche** (`site/data/wochen/JJJJ-kwNN.json`, Format siehe 09). Die Seite berechnet die Kalenderwoche und lädt die passende Datei selbst.
- **Wochenwechsel ab Freitag 14 Uhr:** danach und am Wochenende gilt die Folgewoche als aktuell; „Heute“ erst ab Montag.
- **Button „Nächste Woche (KW NN)“** erscheint nur, wenn eine Folgewoche hinterlegt ist.
- **Pro Tag:** Hauptgericht + vegetarische/vegane Alternative (immer unten). Optional Highlight als drittes Gericht und Zusatz-Zeile (`alternative.zusatz`, z. B. „+ Bocki 8,50 €“).

- **Drittes Gericht mit eigenem Label** (KW 42): `extra` hat ein Label (Standard „Highlight“, z. B. „Eintopf“) und optional „+ Bocki“. Eintöpfe ohne Veggie-Blatt in der PDF stehen als „Eintopf“, nicht als vegetarisch.
- **Label am Hauptgericht** möglich (z. B. „Highlight“ beim Eisbein, KW 42 Mittwoch).
- **Alternative optional**: Steht in der PDF kein Veggie-Gericht (KW 42 Donnerstag), entfällt der V-Block.
- **Allergene von „+ Bocki“** stehen in Klammern hinter dem Namen.
- **Quelle ist die PDF**: Gerichte, Allergene und Preise werden 1:1 übernommen, Veggie nur bei Blatt-Symbol.

- **Mehrere Zusatz-Gerichte pro Tag** (KW 43): `extra` darf eine Liste sein (z. B. zwei Eintöpfe). In der JSON ist `extra` ab KW 43 immer ein Array.
- **PDF ohne Allergene/Veggie-Blatt** (KW 43): Allergene bleiben leer, kein V-Block. Zweite Gerichte ohne Blatt (Rotebeete Bowl, Grießbrei) stehen als „Alternative“, Eintöpfe als „Eintopf“.

- **Tagessuppe** (KW 44): Hühnersuppe steht als Zusatz-Gericht mit Label „Suppe“. Kartoffeln mit Quark und Kirschsuppe mit Klüten ohne Blatt-Symbol als „Alternative“. Reihenfolge wie in der PDF.

- **Vegetarisches Hauptgericht** (KW 47, Montag): Gibt es nur ein Gericht mit Blatt, steht es als Hauptgericht mit Label „vegetarisch“. Allergene stehen wieder in der PDF und werden übernommen; „+ Bocki“ ohne eigene Angabe.
- **Wochengerichte** (KW 50): Block „Jeden Tag in dieser Woche“ (Soljanka, Möhren- und Erbseneintopf je + Bocki) steht an jedem Tag nach den Tagesgerichten. PDF ist ein Bild ohne Textebene, Inhalte abgelesen. Tippfehler „Hühnerfrikassee mir Reis“ als „mit Reis“ übernommen.

- **KW 51:** Gänsekeule (21,90) steht in der PDF zuerst und ist daher Hauptgericht; Kassler bzw. Blutwurst als Alternative. Für Kassler und Blutwurst sind in der PDF keine Allergene angegeben.

## Ablauf neue Woche
Siehe `09-pflege-mit-claude-code.md`. Kurz:
1. PDF nach `site/downloads/` legen.
2. In Claude Code: „Neue Wochenkarte“. Claude legt `site/data/wochen/JJJJ-kwNN.json` an.
3. Nach OK committet Claude. GitHub Pages aktualisiert automatisch. Keine HTML-Datei ändern, kein Export.

## Bisher hinterlegt
KW 39 bis KW 51 (aktuell ab 14.12.2026).
