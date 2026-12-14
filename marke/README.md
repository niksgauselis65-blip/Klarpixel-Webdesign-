# Klarpixel – Logo

Konzept „Fokus-Raster“: Ein 3×3-Raster wird von unscharf (hell) zu klar (pink).
Übersicht aller Varianten: [markenblatt.png](./markenblatt.png)

## Dateien

| Datei                                            | Verwendung                                           |
| ------------------------------------------------ | ---------------------------------------------------- |
| `logo.svg`                                       | Standard-Logo auf hellem Hintergrund                 |
| `logo-negativ.svg`                               | Logo auf dunklem Hintergrund                         |
| `bildmarke.svg` / `-negativ.svg`                 | Nur das Raster, z. B. als Wasserzeichen oder Stempel |
| `app-icon.svg`                                   | Icon auf dunkler Fläche                              |
| `favicon.svg`, `favicon.ico`                     | Browser-Tab (kontrastreicher für kleine Größen)      |
| `png/logo-1200.png`, `png/logo-negativ-1200.png` | Für E-Mail-Signatur, Office, Angebote                |
| `png/apple-touch-icon.png`                       | iPhone/iPad-Homescreen (180 px)                      |
| `png/app-icon-192.png`, `-512.png`               | Web-App-Manifest                                     |
| `png/profilbild-800.png`                         | Social-Media-Profilbild (Instagram, LinkedIn usw.)   |

Alle SVGs enthalten den Schriftzug als Pfade und brauchen keine installierte Schrift.

## Regeln

- **Farben:** Tinte `#12131A`, Signalpink `#D6246E`, Weiß `#FFFFFF`, Grau `#71737D` (Unterzeile)
- **Schrift:** Geist SemiBold (Schriftzug), Geist Medium (Unterzeile), SIL Open Font License
- **Schutzraum:** rundherum mindestens die Breite eines Rasterquadrats freilassen
- **Mindestgröße:** Logo 140 px breit; darunter nur die Bildmarke bzw. das Favicon verwenden
- **Nicht:** verzerren, umfärben, Schatten oder Effekte hinzufügen, den pinken Pixel verschieben

## Neu erzeugen

```bash
cd werkzeug && npm install && npm run build
```

Erzeugt alle SVGs, PNGs, das Favicon und zuletzt das Markenblatt. Die Signalfarbe steht als `ACCENT` in
`werkzeug/build.mjs`; das Markenblatt braucht Chromium (in der Cloud: `PLAYWRIGHT_CHROMIUM_PATH=/opt/pw-browsers/chromium`).
Danach `logo.svg`, `logo-negativ.svg`, `favicon.svg` (als `icon.svg`), `favicon.ico` und `png/apple-touch-icon.png`
(als `apple-icon.png`) in die Website kopieren.
