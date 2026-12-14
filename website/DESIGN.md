# Klarpixel – Design

Verbindliche Gestaltungsregeln dieser Website. Neue Abschnitte und Unterseiten folgen dieser Datei.
Die Werte stehen im Code in `src/app/globals.css` (Farben, Radius) und `src/app/layout.tsx` (Schriften).

## Idee

Aus Unschärfe wird Klarheit: ein abendliches Ladengeschäft aus Pixeln, Notizen zeigen, was die Website für
den Betrieb tut. Ruhige Flächen, eine Signalfarbe, konkrete Beispiele statt Platzhalter.

## Farben

| Rolle          | Wert                  | Einsatz                                                   |
| -------------- | --------------------- | --------------------------------------------------------- |
| Nacht          | `#0B0D14`             | Alle dunklen Flächen: Hero, Qualität, Footer              |
| Nacht, erhöht  | `#1A1E28`             | Zweiter Button und Fensterrahmen auf Nacht                |
| Text auf Nacht | `#EEF0F5` / `#A3A9B8` | Überschriften / Fließtext auf Nacht                       |
| Tinte          | `#12131A`             | Text auf Hell, Hauptbutton auf Hell                       |
| Grau           | `#5F616B`             | Fließtext auf Hell (Kontrast AA)                          |
| Fläche         | `#FFFFFF` / `#F5F6F8` | Seite / abgesetzte Abschnitte                             |
| Linie          | `#E4E5EA`             | Trennlinien und Kartenränder                              |
| Signalpink     | `#D6246E`             | **Nur Signal**: Nummern, Pixel-Knoten, Fokus, Fortschritt |

Beispielfirma „Ihre Firma“ hat eigene Farben (`src/components/home/sample-brand.ts`) und wird nie mit
Klarpixel-Farben gemischt.

### Dunkles Farbschema

Folgt der Systemeinstellung; der Schalter im Header überschreibt sie und merkt sich die Wahl (localStorage).
Seitengrund Nacht `#0B0D14`, abgesetzte Abschnitte `#10131B`, Karten `#141823`, Linien `#222734`, Text
`#EEF0F5` / `#A3A9B8`. Notizen und Hauptbutton kehren sich um (hell auf dunkel). Die Beispielfirma bleibt hell:
sie ist eine Kundenseite, kein Teil unserer Oberfläche.

## Schrift

- Geist 400 und 500 für alles; keine fetten Schnitte. Überschriften `tracking-[-0.03em]`, ohne Punkt am Ende.
- Geist Mono 500 nur für Notizen, Labels und Nummern (11–12 px).
- Größen: H1 44/60/72 px, H2 30/48 px, Fließtext 16–18 px, Zeilenhöhe 1,5–1,6.

## Bausteine

- **Hauptbutton**: auf Hell Tinte mit weißem Text, auf Nacht `#EEF0F5` mit dunklem Text. Nie pink.
- **Nummer**: 24 px, Radius 6 px, Signalpink mit weißer Ziffer (4,8:1), Mono. Für Reihenfolgen (Klarheit, Ablauf, Kontakt).
- **Notiz**: 24–28 px hoch, Radius 5 px, Mono; hell auf Nacht, dunkel auf Hell. Optional mit Linie und
  pinkem Pixel-Knoten (7 px).
- **Karte / Fenster**: Radius 20 px (innen 14 px), 1 px Rand, kein großer Schatten.
- **Listen**: Trennlinien statt Kästen (FAQ, Ablauf, Qualität, Fakten).
- **Seitenkopf** (Unterseiten): Nacht-Fläche wie der Hero, ruhiges Pixelraster ohne Bewegung, Brotkrumen, eine h1,
  Einleitung, höchstens zwei Knöpfe. Das bewegte Pixelfeld gibt es nur auf der Startseite.
- **Abschluss**: Jede Seite außer Kontakt endet mit demselben Aufruf („Projekt anfragen“, E-Mail, Telefon).

## Seiten

Startseite (Überblick, verlinkt weiter) · Leistungen mit je einer Seite pro Leistung (`src/config/services.ts`) ·
Ablauf · FAQ · Über mich (nur echte Angaben, nichts Erfundenes) · Kontakt · Impressum · Datenschutz. Gemeinsame Texte in `src/config/content.ts`, Bausteine in
`src/components/sections.tsx`. Neue Seite: in `sitemap.ts` und im Test `seiten.spec.ts` eintragen.

Ansprache: Klarpixel spricht in der Ich-Form (eine Person), Besucher werden gesiezt. „Wir“ nur, wo beide Seiten
gemeint sind („Wir vereinbaren ein Erstgespräch“, „Lernen wir uns kennen“).

## Raster und Abstand

- Inhaltsbreite `max-w-6xl`, Seitenrand 16/24 px. Abstände im 4-px-Raster.
- Abschnitte 96 px (mobil) / 128 px (ab `md`) vertikal.

## Bewegung

- Einmal, kurz, `cubic-bezier(0.22, 1, 0.36, 1)`; Einblenden mit leichter Unschärfe (Markenidee).
- Keine Endlosschleifen, kein Blinken, keine Scroll-Effekte auf Layout. `prefers-reduced-motion` schaltet alles ab.
- Einzige Ausnahme: das Pixelfeld hinter dem Hero. Ein feines Raster, über das langsam eine Welle pinker Pixel
  läuft (12 s); unter der Maus wird es scharf. Hinter dem Text zurückgenommen, außerhalb des Bildes angehalten,
  bei reduzierter Bewegung steht es still.

## Bewusst nicht

Farbverläufe, Leuchteffekte, Glas, Icons in Farbkreisen, graue Platzhalterbalken, Riesen-Schriftzüge,
Laufbänder, Fake-Zahlen oder erfundene Kundenstimmen, Nachbau bekannter Marken.

## Prüfen

Bildschirmfotos bei 375, 768, 1280 und 1920 px; Lighthouse ≥ 95 in allen Kategorien, mobil und Desktop.
