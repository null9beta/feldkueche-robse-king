# Entwürfe

Varianten zum Vergleichen, bevor etwas in `site/` übernommen wird. Wird nicht veröffentlicht.

Aufbau: `entwuerfe/<thema>/variante-a.html`, `variante-b.html`, … plus `index.html` als Übersicht.
Jede Variante hat `<base href="../../site/">` im `<head>` und nutzt so Bilder, CSS und Daten der echten Seite.

Ansehen: im Repo-Hauptordner `python3 -m http.server 8000`, dann http://localhost:8000/entwuerfe/
