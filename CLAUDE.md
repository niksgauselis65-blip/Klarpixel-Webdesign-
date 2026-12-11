# Klarpixel Webdesign – Projektregeln

Fester Technologie-Stack für alle Kundenwebseiten. Diese Regeln gelten für jedes neue Projekt.

Neue Kundenprojekte starten aus der Vorlage in [`vorlage/`](./vorlage/README.md). Vor dem Bauen wird dort `DESIGN.md` ausgefüllt;
alle Seiten folgen ihr (Beispiel: [`website/DESIGN.md`](./website/DESIGN.md)).

## Stack

| Zweck               | Werkzeug                                      | Hinweis                                                         |
| ------------------- | --------------------------------------------- | --------------------------------------------------------------- |
| Framework           | Next.js (App Router) mit TypeScript           | `strict: true`; statisch rendern, wo immer möglich              |
| Styling             | Tailwind CSS v4                               | Design-Tokens als CSS-Variablen, keine eigenen CSS-Frameworks   |
| Komponenten         | shadcn/ui                                     | Nur einzelne Komponenten per CLI hinzufügen, die genutzt werden |
| Visuelle Highlights | Magic UI                                      | **Sparsam**: höchstens 1–2 Effekte pro Seite, nie im Fließtext  |
| Animationen         | Motion (`motion/react`)                       | Dezent, kurz; `prefers-reduced-motion` respektieren             |
| Icons               | Lucide (`lucide-react`)                       | Einzelimporte, keine ganzen Icon-Sets                           |
| Formulare           | React Hook Form + Zod (`@hookform/resolvers`) | Ein Schema (`zod/mini`) für Client und Server (Server Action)   |
| Tests               | Playwright (`@playwright/test`)               | Mindestens: Startseite, Navigation, Kontaktformular, mobil      |
| Performance         | Lighthouse                                    | Ziel: ≥ 95 in Performance, Accessibility, Best Practices, SEO   |
| Formatierung        | Prettier + `prettier-plugin-tailwindcss`      | Vor jedem Commit formatieren                                    |

Referenz-Quellcode der Bibliotheken (nur lesend, nicht ins Projekt kopieren) liegt bei Bedarf unter
`/home/user/<owner>/<repo>`, z. B. `/home/user/vercel/next.js`.

## Optionale Erweiterungen

Nur einsetzen, wenn das Projekt es wirklich braucht. **Pro Zweck genau eine Bibliothek.** Der Standard-Stack hat Vorrang.

**Komponenten-Quellen (Code wird kopiert, kein npm-Paket):** React Bits, Cult UI, Motion Primitives,
Kokonut UI, Animate UI, Origin UI, Aceternity UI (free). Einzelne Komponenten übernehmen, an die Kundenmarke
anpassen und auf Tailwind und shadcn/ui-Tokens umstellen. Lizenzhinweise siehe [LIZENZEN.md](./LIZENZEN.md).

| Bedarf                                    | Bibliothek                            | Regel                                                                |
| ----------------------------------------- | ------------------------------------- | -------------------------------------------------------------------- |
| Komplexe Scroll-Timelines, Text-Splitting | GSAP (+ ScrollTrigger, SplitText)     | Nur statt Motion, nicht zusätzlich für denselben Effekt              |
| Smooth Scrolling                          | Lenis                                 | Bei `prefers-reduced-motion` deaktivieren                            |
| Einfache Listen- und Layout-Übergänge     | AutoAnimate                           | Für kleine Fälle, wo Motion übertrieben wäre                         |
| Physikbasierte Animationen                | React Spring                          | Nur wenn Motion nicht ausreicht, nie beide parallel                  |
| Echte 3D-Szenen                           | three.js + React Three Fiber (+ drei) | Per `next/dynamic` mit `ssr: false` nachladen, nie im LCP-Bereich    |
| Partikel-Hintergründe                     | tsParticles (`@tsparticles/slim`)     | Slim-Bundle, nachladen, wenige Partikel, auf Mobilgeräten reduzieren |

**HeroUI nicht mit shadcn/ui mischen.** HeroUI ist eine komplette Komponentenbibliothek mit eigenem Theming.
Nur verwenden, wenn ein Projekt bewusst statt shadcn/ui darauf aufbaut.

Schwere Effekte (3D, Partikel, WebGL-Hintergründe) dürfen die Lighthouse-Ziele nicht gefährden. Andernfalls weglassen.

## Abhängigkeiten

- Nur tatsächlich benötigte Pakete installieren. Vor jedem neuen Paket prüfen, ob der Stack es schon abdeckt.
- **Keine** Datenbanken, eigenen Backends, CMS, Auth-Lösungen oder State-Management-Bibliotheken,
  solange der Kunde es nicht ausdrücklich braucht.
- Kontaktformulare: Next.js Server Action + Versand über einen einfachen E-Mail-Dienst; kein eigenes Backend.
- Motion und Magic UI nur in Client-Komponenten laden, die sie wirklich verwenden (`"use client"` so tief wie möglich).

## Qualitätsanspruch jeder Kundenwebseite

- **Individuell**: eigenes Design pro Kunde (Farben, Typografie, Layout). Keine unveränderten Vorlagen,
  shadcn/ui-Komponenten immer an die Marke des Kunden anpassen.
- **Hochwertig**: saubere Typografie, großzügige Abstände, konsistentes Raster.
- **Responsiv**: Mobile-first; prüfen bei 375 px, 768 px, 1280 px, 1920 px.
- **Schnell**: Server Components als Standard, `next/image`, `next/font` (selbst gehostet), kein unnötiges JS.
- **SEO-optimiert**: `metadata`/`generateMetadata` pro Seite, semantisches HTML, eine `h1` pro Seite,
  `sitemap.ts`, `robots.ts`, Open-Graph-Bilder, strukturierte Daten (JSON-LD, z. B. `LocalBusiness`).
- **Barrierefrei**: Kontraste nach WCAG AA, Tastaturbedienung, Alt-Texte, Labels an allen Formularfeldern.
- **Rechtliches (DE)**: Impressum und Datenschutzerklärung; keine externen Dienste (Fonts, Analytics, Maps)
  ohne Einwilligung bzw. nur selbst gehostet.

## Ablauf vor der Auslieferung

1. `npx prettier --check .`
2. `npm run typecheck` und `npm run lint`
3. `npm run build`
4. `npx playwright test`
5. Lighthouse gegen den Produktions-Build (`npm run start`), mobil und Desktop

## Entwicklungswerkzeuge (Claude Code)

Als Projekt-Plugins in [`.claude/settings.json`](./.claude/settings.json) eingetragen und auf einen geprüften Commit
festgelegt. Sie helfen nur bei der Entwicklung und werden nie an Website-Besucher ausgeliefert.

| Werkzeug | Zweck                                                                                             | Voraussetzung | Hinweis                                                                     |
| -------- | ------------------------------------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------- |
| Ponytail | Hält Claude zur einfachsten Lösung an: YAGNI, Standardmittel zuerst, keine Abstraktion auf Vorrat | Node.js       | Feld „Webhook URL“ leer lassen, dann verlässt nichts den Rechner            |
| Graphify | Wissensgraph über Code und Doku, damit Claude Zusammenhänge findet, ohne alles zu lesen           | `uv` (`uvx`)  | Code wird lokal analysiert; Ausgabe in `graphify-out/` wird nicht committet |
| Unslop   | Anleitung, mit der Claude KI-typische Oberflächen findet und zu eigenständigem Design umbaut      | –             | Bei jedem Design-Durchgang anwenden; Prüfliste und Werte stehen im Plugin   |

- Aktivieren: Ordner in Claude Code öffnen, dem Ordner vertrauen, dann über `/plugin` installieren.
- Bei Konflikten gelten die Regeln dieser Datei. Ponytail kürzt Code, nicht den Qualitätsanspruch:
  Barrierefreiheit, SEO, Tests und Rechtliches bleiben Pflicht.
- Version anheben: neuen Commit prüfen, `ref` in `.claude/settings.json` ändern und [LIZENZEN.md](./LIZENZEN.md) aktualisieren.

## Lizenzen

Übersicht und Pflichten siehe [LIZENZEN.md](./LIZENZEN.md). Neue Abhängigkeiten vor dem Einsatz auf
ihre Lizenz prüfen und dort eintragen.
