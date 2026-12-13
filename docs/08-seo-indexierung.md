# SEO & Indexierung

Stand: 11.10.2026 · Seite ist zur Indexierung freigegeben.

## Entscheidungen
- **Alle vier Seiten indexierbar**: `<meta name="robots" content="index, follow">`.
- **Kanonische Domain**: `https://www.feldkueche-robseking.de/` (ASCII, mit www). Grund: Der Server leitet bereits die Adresse ohne www auf www weiter (Info 11.10.2026); Canonical, Sitemap, OG-Tags und JSON-LD müssen dazu passen. `feldküche-robseking.de` (mit/ohne www) soll ebenfalls auf `https://www.feldkueche-robseking.de/` weiterleiten.
- **Pro Seite**: eigener `<title>`, `meta description`, `canonical`, Open-Graph-Tags (Vorschaubild `assets/aussen-2.jpg`).
- **Strukturierte Daten** (nur Startseite): JSON-LD `Restaurant` mit Adresse, Telefon, E-Mail, Öffnungszeiten Mo–Fr 07:00–14:00 (seit 01.11.2026), Logo, Instagram.
- **Nur `site/` ist öffentlich**, `docs/` ist nicht abrufbar (seit 13.12.2026).
- **robots.txt** erlaubt alles und verweist auf `sitemap.xml`.
- **sitemap.xml**: vier URLs; Startseite `weekly`/1.0, Rechtsseiten `yearly`/0.3.
- **Meta-Tags direkt im `<head>`** jeder Seite (seit dem schlanken Neubau 13.12.2026), für Crawler ohne JavaScript lesbar. Die Wochenkarte selbst wird per JavaScript aus JSON geladen; Google rendert JavaScript, das reicht.

## Suchergebnis-Text (Snippet)
- Google nimmt die `meta description` nur als Vorschlag. Passt sie nicht zur Suche oder war sie beim Crawlen noch nicht da, setzt Google den Text aus sichtbaren Seitentexten zusammen.
- **Unsichtbarer Trenner „ – “** zwischen „TNT“ und „Täglich neuer Topf“ (visuell versteckt, für Google und Screenreader lesbar). Sonst wird daraus „TNTTäglich neuer Topf“.
- **`data-nosnippet` auf der Hero-Buttonleiste**, damit „Zur Wochenkarte · Zur Speisekarte · Anfahrt“ nicht im Snippet landet.
- Änderungen erscheinen erst nach erneutem Crawl. Beschleunigen: Search Console → URL-Prüfung → „Indexierung beantragen“.

## Nach Livegang
- [x] Google Search Console: Domain-Property anlegen, `sitemap.xml` einreichen, erledigt 13.12.2026
- [ ] Google-Unternehmensprofil mit Website-URL verknüpfen (Stand 13.12.2026: verknüpft, aber als `https://www.feldkueche-robseking.de/#wochenkarte`. `#wochenkarte` soll raus, Inhaber fragen)
- [ ] Rich-Results-Test für die Startseite
- [ ] `lastmod` in `sitemap.xml` bei größeren Änderungen anpassen
