# Sophia – Coaching-Website

Eigenständige statische Seite (HTML/CSS/JS, kein Build-Prozess) für Sophias
Coaching: Selbstwert, Körperakzeptanz & ganzheitliche Verbindung,
Bindungsmuster, Dating & Beziehungen, Vertrauen, gesundes Essverhalten und
Erziehungsfragen.

## Lokal ansehen

```bash
cd sophia
python3 -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## Aufbau & Scroll-Animationen

| Bereich | Effekt |
| --- | --- |
| Hero | Hintergrund-Video (Happy Wan), das beim Scrollen zur abgerundeten Karte schrumpft |
| Manifest | 340vh gepinnte Szene aus 5 Bildebenen (Himmel, Sonne, Hügel, Sophia, Gräser) + 18 einzeln schwebende Blütenblätter |
| Intro | Text färbt sich Wort für Wort beim Scrollen ein |
| Themen | Gepinnter horizontaler Scroll durch 7 Themenkarten mit Bild-Parallax |
| Ernährung | Bogen-Bild mit Clip-Path-Reveal und Parallax-Blättern |
| Der Weg | Fortschrittslinie, die mit dem Scrollen wächst |
| Über mich | Freigestelltes Portrait vor Bogen-Ebenen mit Parallax |
| Statement | Scroll-gesteuertes Laufband über Parallax-Bild |

Alle Animationen laufen ohne Bibliotheken in `script.js` und werden bei
„Bewegung reduzieren“ (prefers-reduced-motion) abgeschaltet.

## Schriften

Cormorant Garamond und Manrope liegen lokal in `assets/fonts/` (variable WOFF2, Zeichensatz Latin).
Es wird nichts von Google Fonts nachgeladen, damit beim Besuch keine Daten an Google gehen.

## Medien

Alle Bilder in `assets/images/` wurden mit **Nano Banana 3** (Higgsfield)
erzeugt, Sophia ist darauf immer allein zu sehen. Die Ebenen `layer-hills`,
`layer-grass`, `sophia-cutout` und `petal-*` sind transparente WebP-Dateien.
Das Hero-Video `assets/video/hero.mp4` stammt von **Happy Wan** (Higgsfield)
und ist als nahtloser Loop (vorwärts + rückwärts) kodiert.

## Noch anzupassen

- `CONTACT_EMAIL` oben in `script.js` auf Sophias echte Adresse setzen
  (das Formular öffnet eine vorbereitete E-Mail).
- Impressum- und Datenschutz-Links im Footer verlinken.
- Preise/Formate im Bereich „Angebot“ nach Bedarf ergänzen.
