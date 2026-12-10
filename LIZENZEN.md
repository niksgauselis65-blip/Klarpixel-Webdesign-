# Lizenzübersicht – Klarpixel-Stack

Stand: 10.12.2026. Geprüft anhand der LICENSE-Dateien der Repositories und der Lizenzangaben im npm-Registry.
**Keine Rechtsberatung.** Im Zweifel juristisch prüfen lassen.

| Bibliothek             | npm-Paket                                | Version (geprüft) | Lizenz                                        | Kommerziell nutzbar  |
| ---------------------- | ---------------------------------------- | ----------------- | --------------------------------------------- | -------------------- |
| Next.js                | `next`                                   | 16.5.1            | MIT                                           | Ja                   |
| TypeScript             | `typescript`                             | 7.0.2             | Apache-2.0                                    | Ja                   |
| Tailwind CSS           | `tailwindcss`                            | 4.3.5             | MIT                                           | Ja                   |
| shadcn/ui              | `shadcn` (CLI, kopiert Code ins Projekt) | 4.24.1            | MIT                                           | Ja                   |
| Magic UI (Open Source) | – (Code wird ins Projekt kopiert)        | –                 | MIT                                           | Ja                   |
| Motion                 | `motion`                                 | 15.0.2            | MIT                                           | Ja                   |
| Lucide                 | `lucide-react`                           | 1.89.0            | ISC (+ MIT für von Feather abgeleitete Icons) | Ja                   |
| React Hook Form        | `react-hook-form`                        | 7.93.0            | MIT                                           | Ja                   |
| Zod                    | `zod`                                    | 4.6.7             | MIT                                           | Ja                   |
| Hookform Resolvers     | `@hookform/resolvers`                    | 7.0.13            | MIT                                           | Ja                   |
| Playwright             | `@playwright/test`                       | 1.65.2            | Apache-2.0                                    | Ja (nur Entwicklung) |
| Lighthouse             | `lighthouse`                             | 13.7.0            | Apache-2.0                                    | Ja (nur Entwicklung) |
| Prettier               | `prettier`                               | 3.10.2            | MIT                                           | Ja (nur Entwicklung) |

Für Bildskripte (z. B. `website/scripts/hero-szene.mjs`) zusätzlich `sharp` 0.35.6 (Apache-2.0, nur Entwicklung;
die mitgelieferten libvips-Binärdateien stehen unter LGPL-3.0-or-later). Ausgeliefert werden nur die erzeugten Bilder.

Typische Begleitpakete von shadcn/ui, ebenfalls geprüft: `radix-ui` (MIT), `class-variance-authority`
(Apache-2.0), `clsx` (MIT), `tailwind-merge` (MIT), `tw-animate-css` (MIT), `prettier-plugin-tailwindcss` (MIT).

## Optionale Erweiterungen

| Bibliothek           | Bezug                                     | Version (geprüft) | Lizenz                                            | Kommerziell in Kundenprojekten           |
| -------------------- | ----------------------------------------- | ----------------- | ------------------------------------------------- | ---------------------------------------- |
| React Bits           | Code kopieren                             | –                 | **MIT + Commons Clause**                          | Ja, mit Einschränkung (s. u.)            |
| Animate UI           | Code kopieren                             | –                 | **MIT + Commons Clause**                          | Ja, mit Einschränkung (s. u.)            |
| Cult UI              | Code kopieren                             | –                 | MIT                                               | Ja                                       |
| Motion Primitives    | Code kopieren                             | –                 | MIT                                               | Ja                                       |
| Kokonut UI           | Code kopieren                             | –                 | MIT                                               | Ja                                       |
| Origin UI (coss.com) | Code kopieren                             | –                 | MIT                                               | Ja                                       |
| Aceternity UI        | Code kopieren                             | –                 | **Nicht geprüft** (Website hier nicht erreichbar) | Vor Einsatz prüfen                       |
| HeroUI               | `@heroui/react`                           | 3.2.9             | Apache-2.0                                        | Ja                                       |
| GSAP (inkl. Plugins) | `gsap`                                    | 3.15.1            | **Proprietär**: „Standard no charge license“      | Ja, kostenlos, mit Einschränkung (s. u.) |
| Lenis                | `lenis`                                   | 1.3.30            | MIT                                               | Ja                                       |
| AutoAnimate          | `@formkit/auto-animate`                   | 0.11.0            | MIT                                               | Ja                                       |
| React Spring         | `@react-spring/web`                       | 10.1.2            | MIT                                               | Ja                                       |
| three.js             | `three`                                   | 0.187.0           | MIT                                               | Ja                                       |
| React Three Fiber    | `@react-three/fiber` (+ `drei`)           | 9.8.2 / 10.7.9    | MIT                                               | Ja                                       |
| tsParticles          | `@tsparticles/react`, `@tsparticles/slim` | 4.6.0             | MIT                                               | Ja                                       |

### Einschränkungen im Detail

- **React Bits und Animate UI (Commons Clause):** Die Nutzung in Websites ist ausdrücklich erlaubt, auch kommerziell.
  **Verboten** ist, die Komponenten selbst zu verkaufen oder weiterzuverbreiten, einzeln oder im Paket
  (z. B. als UI-Kit, Template-Paket oder Komponentenbibliothek). Bei React Bits gilt das auch für die
  Tools (Background Studio usw.), Sounds und Exporte als eigenständiges Produkt.
  → Für Kundenwebseiten unproblematisch. **Nicht** in Vorlagen oder Kits verwenden, die Klarpixel verkauft.
- **GSAP:** Laut README „100% FREE … even for commercial use“, inklusive aller früheren Club-Plugins
  (SplitText, MorphSVG, ScrollSmoother usw.). Die Lizenz ist aber **nicht Open Source**. Nach meinem Kenntnisstand
  schließt sie die Nutzung in Produkten aus, die mit Webflow konkurrieren (z. B. visuelle No-Code-Animations-Builder).
  Die Seite gsap.com/standard-license war aus dieser Umgebung nicht abrufbar, daher den Wortlaut dort einmal selbst lesen.
- **Unslop (CC BY 4.0):** Nutzen ist frei. Wer Texte oder Bilder daraus kopiert oder bearbeitet weitergibt, muss
  „unslop by Damir Sokolovsky (@heydamir), CC BY 4.0“ nennen. Die Website selbst enthält nichts davon.
- **Aceternity UI:** Bedingungen unter ui.aceternity.com selbst prüfen, vor allem Namensnennung,
  Weiterverbreitung und den Unterschied zwischen Free und Pro.

## Entwicklungswerkzeuge (Claude-Code-Plugins)

Laufen nur beim Entwickeln, werden nicht ausgeliefert. Eingebunden über [`.claude/settings.json`](./.claude/settings.json).

| Werkzeug | Bezug                                     | Version (geprüft)        | Lizenz                                                  | Kommerziell nutzbar                             |
| -------- | ----------------------------------------- | ------------------------ | ------------------------------------------------------- | ----------------------------------------------- |
| Graphify | Plugin + Python-Paket `graphifyy` (`uvx`) | 0.9.129 (Commit 10e7522) | Apache-2.0 (frühere Beiträge zusätzlich MIT, s. NOTICE) | Ja (nur Entwicklung)                            |
| Ponytail | Plugin                                    | 5.3.3 (Commit ebd8654)   | MIT                                                     | Ja (nur Entwicklung)                            |
| Unslop   | Plugin (nur Anleitung, kein Code)         | Commit 8091f22           | **CC BY 4.0**                                           | Ja (nur Entwicklung), mit Namensnennung (s. u.) |

## Pflichten

- **MIT / ISC**: Copyright- und Lizenzhinweis muss in Kopien erhalten bleiben. Bei npm-Paketen geschieht das
  automatisch über `node_modules`. Bei **kopiertem Code (shadcn/ui, Magic UI)** den Lizenzhinweis im Projekt
  behalten, z. B. in einer `THIRD_PARTY_NOTICES.md`.
- **Apache-2.0**: Lizenz- und NOTICE-Hinweise erhalten; Änderungen an deren Quellcode kennzeichnen.
  TypeScript, Playwright, Lighthouse, sharp und Graphify sind reine Entwicklungswerkzeuge und werden nicht an Besucher ausgeliefert.

## Achtung

- **Magic UI Pro** und **Motion+** (kostenpflichtige Erweiterungen) haben eigene, kommerzielle Lizenzen.
  Nur die freien Open-Source-Versionen sind hier freigegeben.
- **Schriften und Bilder** sind nicht Teil dieser Prüfung. Jede Schrift (z. B. Google Fonts, meist OFL) und
  jedes Stock-Foto pro Kunde gesondert lizenzieren.
- Lizenzen können sich mit neuen Versionen ändern. Bei Major-Updates erneut prüfen.
