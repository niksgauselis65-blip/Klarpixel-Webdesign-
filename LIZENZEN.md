# Lizenzübersicht – Klarpixel-Stack

Stand: 09.12.2026. Geprüft anhand der LICENSE-Dateien der Repositories und der Lizenzangaben im npm-Registry.
**Keine Rechtsberatung.** Im Zweifel juristisch prüfen lassen.

| Bibliothek             | npm-Paket                                  | Version (geprüft) | Lizenz     | Kommerziell nutzbar |
| ---------------------- | ------------------------------------------ | ----------------- | ---------- | ------------------- |
| Next.js                | `next`                                     | 16.5.1            | MIT        | Ja                  |
| TypeScript             | `typescript`                               | 7.0.2             | Apache-2.0 | Ja                  |
| Tailwind CSS           | `tailwindcss`                              | 4.3.5             | MIT        | Ja                  |
| shadcn/ui              | `shadcn` (CLI, kopiert Code ins Projekt)   | 4.24.1            | MIT        | Ja                  |
| Magic UI (Open Source) | – (Code wird ins Projekt kopiert)          | –                 | MIT        | Ja                  |
| Motion                 | `motion`                                   | 15.0.2            | MIT        | Ja                  |
| Lucide                 | `lucide-react`                             | 1.89.0            | ISC (+ MIT für von Feather abgeleitete Icons) | Ja |
| React Hook Form        | `react-hook-form`                          | 7.93.0            | MIT        | Ja                  |
| Zod                    | `zod`                                      | 4.6.7             | MIT        | Ja                  |
| Hookform Resolvers     | `@hookform/resolvers`                      | 7.0.13            | MIT        | Ja                  |
| Playwright             | `@playwright/test`                         | 1.65.2            | Apache-2.0 | Ja (nur Entwicklung) |
| Lighthouse             | `lighthouse`                               | 13.7.0            | Apache-2.0 | Ja (nur Entwicklung) |
| Prettier               | `prettier`                                 | 3.10.2            | MIT        | Ja (nur Entwicklung) |

Typische Begleitpakete von shadcn/ui, ebenfalls geprüft: `radix-ui` (MIT), `class-variance-authority`
(Apache-2.0), `clsx` (MIT), `tailwind-merge` (MIT), `tw-animate-css` (MIT), `prettier-plugin-tailwindcss` (MIT).

## Pflichten

- **MIT / ISC**: Copyright- und Lizenzhinweis muss in Kopien erhalten bleiben. Bei npm-Paketen geschieht das
  automatisch über `node_modules`. Bei **kopiertem Code (shadcn/ui, Magic UI)** den Lizenzhinweis im Projekt
  behalten, z. B. in einer `THIRD_PARTY_NOTICES.md`.
- **Apache-2.0**: Lizenz- und NOTICE-Hinweise erhalten; Änderungen an deren Quellcode kennzeichnen.
  TypeScript, Playwright und Lighthouse sind reine Entwicklungswerkzeuge und werden nicht an Besucher ausgeliefert.

## Achtung

- **Magic UI Pro** und **Motion+** (kostenpflichtige Erweiterungen) haben eigene, kommerzielle Lizenzen.
  Nur die freien Open-Source-Versionen sind hier freigegeben.
- **Schriften und Bilder** sind nicht Teil dieser Prüfung. Jede Schrift (z. B. Google Fonts, meist OFL) und
  jedes Stock-Foto pro Kunde gesondert lizenzieren.
- Lizenzen können sich mit neuen Versionen ändern. Bei Major-Updates erneut prüfen.
