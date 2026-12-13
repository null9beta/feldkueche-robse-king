# Projekt & Inhalte

## Ausgangslage
- Imbiss „Feldküche Robse King“, Berliner Chaussee 18a, Kremmen. Frühstück · Mittagstisch · Catering.
- Claim: **„TNT – Täglich neuer Topf“**.
- Öffnungszeiten: Mo–Fr 7–14 Uhr (seit 01.11.2026, vorher 6–14 Uhr).

## Entscheidungen
- **One-Pager plus drei Unterseiten** (Impressum, Datenschutz, Allergene & Zusatzstoffe). Kurze Wege, alles Wichtige auf einer Seite; Rechtstexte getrennt.
- **Sprache Deutsch, Ansprache „ihr“.** Passt zum lockeren Imbiss-Charakter.
- **Hero-Buttons:** „Zur Wochenkarte“ (primär), „Zur Speisekarte“ und „Anfahrt“ (beide Outline Schwarz), in einer Zeile; unter 560px Wochenkarte volle Breite, darunter die beiden anderen nebeneinander.
- **Wochenkarte steht direkt nach dem Hero.** Häufigster Besuchsgrund ist „Was gibt’s heute?“.
- **Sektionsreihenfolge:** Header · Hero · Wochenkarte · Speisekarte · Über uns · (Galerie) · Catering + Treuekarte · Öffnungszeiten & Anfahrt · Kontakt & Social Media · Footer.
- **Galerie vorerst ausgeblendet** (Schalter `showGallery`), bis echte Gerichte-Fotos vorliegen. Nav-Eintrag „Galerie“ entfällt dann automatisch. Keine Platzhalter live.
- **„Heute“-Hervorhebung und Geöffnet-Status** werden clientseitig aus der Uhrzeit berechnet. Kein Pflegeaufwand.
- **Treuekarte als Original-Foto** auf der Kachel („Stempel“-Optik). Wiedererkennung an der Theke.
- **Catering-Anfrage per Telefon oder E-Mail**, kein Formular. Kein Backend, keine Formular-Datenschutzpflichten.
- **Wochenkarte und Speisekarte zusätzlich als PDF.** Zum Ausdrucken/Teilen per WhatsApp.

## Verworfen
- Kontaktformular (Backend + Datenschutz-Aufwand).
- Eingebettete Google-Maps-Karte (Cookies/Drittanbieter, siehe 04).
- Cookie-Banner (nicht nötig, siehe 04).
