# Testo · Iron Journey + Testo-Investo Krypto

Zwei eigenständige Seiten mit zwei eigenen Links, gemeinsam über GitHub Pages veröffentlicht
(statisches HTML/CSS/JS, kein Build-Prozess):

| Seite | Link | Dateien |
| --- | --- | --- |
| **Bodybuilding – Iron Journey** | `https://testo-investo.github.io/Website/` | `index.html`, `styles.css`, `script.js`, `content.js` |
| **Investment – Testo-Investo Krypto** | `https://testo-investo.github.io/Website/krypto/` | `krypto/index.html`, `krypto/krypto.css`, `krypto/krypto.js`, Bilder in `assets/krypto/` |

Beide Seiten nutzen den gemeinsamen Ordner `assets/` sowie `impressum.html` und `datenschutz.html`.
Die Krypto-Seite verlinkt im Abschnitt „Über mich“ und im Footer auf die Iron Journey;
die Iron-Journey-Seite verlinkt nicht auf die Krypto-Seite.

## Testo-Investo Krypto – Scroll-Szenen

Jede Szene ist ein angepinnter Abschnitt (`[data-scene]`). `krypto/krypto.js` setzt beim Scrollen
die CSS-Variable `--p` (0 → 1); `krypto/krypto.css` berechnet daraus alle Bewegungen der Bildebenen.
Elemente mit `data-at="0.4"` werden eingeblendet, sobald die Szene 40 % erreicht hat.

| Szene | Ebenen |
| --- | --- |
| Hero | Video `assets/video/krypto-hero-*.mp4` (Happy Wan, läuft einmal und bleibt auf dem Chart-Hoch stehen) · Wort „INVESTO“ · echtes Foto `cut-deadlift` · fliegende Coins `coins-*.webp` |
| Konzept „Testo × Investo“ | Wörter fahren zusammen · Langhantel mit Bitcoin-Scheiben `barbell-*.webp` wird angehoben · 4 Regel-Karten |
| Trainingsplan | Horizontaler Scroll durch 6 „Sätze“, die Hantel lädt dabei Scheiben |
| Über mich | Echtes Umkleide-Foto `locker` · echtes Foto `cut-topform` · Zähler 0 → 22 · Coins |
| Gipfel | Himmel `sky` · Goldberg `mountain` steigt auf · dein echtes Foto `summit-testo` (freigestellt) erscheint auf der Spitze · Coins |

KI-Bilder (Nano Banana 3, freigestellte Ebenen mit transparentem Hintergrund) liegen in
`assets/krypto/`. Personen-Ebenen der Startseite sind **echte, freigestellte Fotos** aus `assets/layers/`.
Wer „Bewegung reduzieren“ eingestellt hat, bekommt alles statisch und kein Video.

**Vor dem Launch prüfen:** Preise der Pakete stehen auf „Preis auf Anfrage“. Der Risikohinweis
auf der Startseite und im Impressum ist eine Vorlage und keine Rechtsberatung – Coaching rund um
Geldanlage kann je nach Ausgestaltung erlaubnispflichtig sein, das bitte einmal fachlich prüfen lassen.

---

# Iron Journey (`index.html`)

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

Danach `http://localhost:8000` (Iron Journey) bzw. `http://localhost:8000/krypto/` (Krypto) öffnen.

## Hosting mit GitHub Pages

1. Branch nach `main` mergen.
2. **Settings → Pages**: Source `Deploy from a branch`, Branch `main`, Ordner `/ (root)`.
3. Nach ein bis zwei Minuten ist die Seite unter der angezeigten URL erreichbar.
