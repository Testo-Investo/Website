# Testo · Iron Journey

Persönliche Bodybuilding-Seite: Story als Zeitstrahl, Vorher/Nachher-Regler,
Progress-Galerie mit Jahresfilter und Lightbox, Bestleistungen.
Statisches HTML/CSS/JS – kein Build-Prozess nötig.

## Inhalte pflegen

Alle Texte, Zahlen und Bilder stehen in **`content.js`**. HTML musst du nicht anfassen.

### Neues Progress-Foto hochladen

1. Bild in `assets/progress/` ablegen (z. B. `2026-10-front.jpg`, ideal ≤ 2000 px Breite, .jpg/.webp).
2. In `content.js` bei `gallery` ganz oben eine Zeile ergänzen:
   ```js
   { src: "assets/progress/2026-10-front.jpg", date: "2026-10", caption: "Front Double Biceps", tag: "Aufbau" },
   ```
3. Committen und pushen. Das neueste Bild bekommt automatisch das „Neu“-Badge,
   der Jahresfilter aktualisiert sich von selbst.

Einträge mit `src: null` werden als Platzhalter angezeigt.

### Vorschaubilder (schnelle Ladezeit)

Kacheln und Vorschauen laden eine verkleinerte Version `<foto>.thumb.webp`
(max. 900 px), die Großansicht das Original. Nach dem Hinzufügen neuer Fotos:

```bash
pip install pillow
python3 tools/make_thumbs.py .
```

Fehlt eine Vorschau, lädt die Seite automatisch das Original – es geht also
nichts kaputt, die Seite ist dann nur etwas langsamer.

### Neues Fotoshooting

1. Ordner anlegen, z. B. `assets/shootings/2027/`, Fotos hineinlegen.
2. In `content.js` bei `shootings` einen Block nach dem Muster von 2017 ergänzen.
   Die Collage ordnet sich automatisch an (am besten 5 Fotos:
   1. Querformat, 2.+3. Hochformat, 4.+5. Querformat). `focus` steuert den Bildausschnitt.

## Scroll-Animationen & Bildebenen

Die Seite arbeitet mit **angepinnten Scroll-Szenen** aus mehreren Ebenen, die sich
beim Scrollen unterschiedlich schnell bewegen (Parallax):

| Szene | Hintergrund (`assets/layers/`) | Person (freigestellt) |
| --- | --- | --- |
| Hero | Video `assets/video/hero-gym-*.mp4` (Poster: `gym-*.webp`) | `cut-deadlift-*.webp` |
| Topform | `locker-*.webp` + Zahl zählt 133 → 115 | `cut-topform-*.webp` |
| Story | `rings-*.webp` | `cut-rings-*.webp` |
| Bühne | `stage-*.webp` | `cut-stage-*.webp` |
| Shooting | `cable-*.webp` | `cut-cable-*.webp` |

- Hintergründe = Originalfoto, in dem die Person per KI (Nano Banana 3) entfernt wurde.
- Personen = freigestellte **Originalfotos** (keine KI-Neuberechnung von Gesicht/Körper).
- `fx-dust.webp` = Kreidestaub-Ebene im Vordergrund.
- Hero-Video: KI-generiert (Happy Wan) aus dem leeren Studio, nahtlose 8-s-Schleife ohne Ton.
- Texte der Szenen stehen in `content.js` unter `scenes` bzw. `spotlight.layers`.
- Wer „Bewegung reduzieren“ eingestellt hat, bekommt alles statisch und kein Video.

## Änderungen sofort sichtbar machen (Cache)

Browser – vor allem auf dem Handy – merken sich `styles.css`, `script.js` und
`content.js`. Damit Änderungen sofort ankommen, hängt in den HTML-Dateien eine
Versionsnummer dran (`styles.css?v=20261216b`). Nach Änderungen an diesen
Dateien die Nummer in **allen** HTML-Dateien erhöhen (z. B. `…c`).

## Impressum & Datenschutz

`impressum.html` und `datenschutz.html` sind **Vorlagen**: Alle Angaben in
`[eckigen Klammern]` vor dem Launch durch echte Daten ersetzen (keine Rechtsberatung).
Die Datenschutzerklärung geht davon aus, dass die Seite über GitHub Pages läuft,
keine Cookies/Tracking nutzt und die Schriften lokal lädt (`assets/fonts/`).
Kommen Kontaktformular, Statistik-Tool, eingebettete Instagram-Posts o. Ä. dazu,
muss sie angepasst werden.

## Eigene Domain – Checkliste

Beim Umzug von `testo-investo.github.io/Website/` auf eine eigene Domain anpassen:

- `index.html`: `canonical`, `og:url`, `og:image` (Adresse der Seite)
- `sitemap.xml` und `robots.txt`: Adresse
- `404.html`: `<base href="/Website/">` → `<base href="/">`
- In GitHub unter Settings → Pages die Domain eintragen (legt eine `CNAME`-Datei an)

## Lokal ansehen

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## Hosting mit GitHub Pages

1. Branch nach `main` mergen.
2. **Settings → Pages**: Source `Deploy from a branch`, Branch `main`, Ordner `/ (root)`.
3. Nach ein bis zwei Minuten ist die Seite unter der angezeigten URL erreichbar.
