# Analytics (Umami)

## Entscheidungen
- **Umami Cloud (EU)**, cookielos und anonym. Keine Einwilligung nötig, trotzdem Opt-out angeboten.
- **Script im `<head>` aller vier Seiten:**
```html
<script defer src="https://cloud.umami.is/script.js"
  data-website-id="f92c701f-8dc9-4225-9aec-14ad61744962"
  data-domains="feldkueche-robseking.de,www.feldkueche-robseking.de,xn--feldkche-robseking-q6b.de,www.xn--feldkche-robseking-q6b.de"></script>
```
- **`data-domains`** begrenzt das Tracking auf die echten Domains. Lokale Tests und Vorschauen zählen nicht.
- **Opt-out**: Button in der Datenschutzerklärung setzt `localStorage["umami.disabled"] = "1"`.

## Events
Klicks (`data-umami-event`):
- Header: Logo · Nav: <Menüpunkt> · Nav mobil: <Menüpunkt> (Speisekarte, Über uns, Galerie, Catering, Kontakt)
- Hero: Wochenkarte · Hero: Speisekarte · Hero: Anfahrt
- Allergene-Legende: Wochenkarte · Allergene-Legende: Speisekarte
- Download Wochenkarte (mit `data-umami-event-kw`), Download Wochenkarte nächste Woche, Download Speisekarte
- Catering: Anruf · Catering: E-Mail
- Kontakt: Anruf · Kontakt: E-Mail
- Route planen · Karte: Umgebung
- Social: Instagram · Facebook · TikTok · WhatsApp · Google-Bewertung
- Winterpause: Leiste · Winterpause: WhatsApp (nur während der Winterpause sichtbar, siehe 02)
- Footer: Anruf · Footer: Impressum · Footer: Datenschutz · Footer: Allergene · Footer: Ohne Cookies

Entscheidung: **Jeder Link der Startseite ist getrackt** (außer OSM-Lizenzlink). Desktop- und Mobil-Navigation getrennt, um die Nutzung des Burger-Menüs zu sehen.

Sektionen (IntersectionObserver, `rootMargin: 0px 0px -50% 0px`, einmal pro Aufruf):
`Sektion: Wochenkarte`, `Speisekarte`, `Über uns`, `Galerie`, `Catering & Treuekarte`, `Anfahrt`, `Kontakt & Social Media`

## Nach Livegang prüfen
- Umami-Dashboard → Realtime: kommen Besuche an?
- Events-Tab: erscheinen Downloads und Sektionen?


**Neu (12.10.2026):** `Hinweis: Anruf (Stempel)`, `Hinweis: Anruf (Leiste)`, `Hinweis: Anruf (Bon)` – Telefon-Link im Vorbestellen-Hinweis, je nach gewählter Variante.
