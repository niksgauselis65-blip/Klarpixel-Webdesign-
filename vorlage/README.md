# Klarpixel Projektvorlage

Startpunkt für jede Kundenwebseite. Stack und Regeln: [../CLAUDE.md](../CLAUDE.md),
Lizenzen: [../LIZENZEN.md](../LIZENZEN.md).

Enthalten: Next.js 16 (App Router, TypeScript, Cache Components), Tailwind CSS v4,
shadcn/ui (Button, Input, Textarea, Label, Sheet), Motion, Lucide, Kontaktformular
mit React Hook Form + Zod + Server Action, Playwright-Tests, Lighthouse-Skript, Prettier.

Bewusst **nicht** enthalten: Datenbank, CMS, Auth, Magic UI und optionale Bibliotheken.
Diese nur bei Bedarf hinzufügen.

## Neues Kundenprojekt anlegen

```bash
cp -r vorlage ../kunde-name && cd ../kunde-name
rm -rf node_modules .next && npm install
npx playwright install chromium   # einmalig pro Rechner
cp .env.example .env.local
```

Dann in dieser Reihenfolge anpassen:

0. **`DESIGN.md`**: Gestaltung festlegen (Idee, Referenzen, Farben, Schrift), bevor gebaut wird
1. **`src/config/site.ts`**: Name, Domain, Kontakt, Adresse, Rechtsangaben, Navigation
2. **`src/app/globals.css`**: Markenfarben (`:root`), Radius; Kontrast prüfen
3. **`src/app/layout.tsx`**: Schriften (`next/font`), `themeColor`
4. **`src/app/page.tsx`**: Inhalte, Bilder (`next/image`)
5. **`src/app/opengraph-image.tsx`**: Vorschaubild
6. **Impressum / Datenschutz**: Datenschutzerklärung ist nur ein Platzhalter!
7. **`.env.local`**: `NEXT_PUBLIC_SITE_URL`, Resend-Zugang für das Kontaktformular

## Befehle

| Befehl               | Zweck                                                           |
| -------------------- | --------------------------------------------------------------- |
| `npm run dev`        | Entwicklungsserver auf http://localhost:3000                    |
| `npm run build`      | Produktions-Build                                               |
| `npm run format`     | Alles mit Prettier formatieren                                  |
| `npm run typecheck`  | TypeScript prüfen                                               |
| `npm run lint`       | ESLint                                                          |
| `npm run test:e2e`   | Playwright (baut und startet die Seite selbst), Desktop + Mobil |
| `npm run lighthouse` | Lighthouse mobil + Desktop gegen den Build, Ziel ≥ 95           |
| `npm run check`      | Format, Typen, Lint und Tests in einem                          |

Lighthouse gegen die Live-Seite: `LH_URL=https://www.kunde.de npm run lighthouse`.
Eigenen Chromium nutzen: `PLAYWRIGHT_CHROMIUM_PATH` (Tests) bzw. `CHROME_PATH` (Lighthouse) setzen.

## Komponenten hinzufügen

```bash
npx shadcn@latest add dialog accordion   # shadcn/ui
npx shadcn@latest add @magicui/marquee   # Magic UI (sparsam!)
```

## Kontaktformular

`src/lib/contact-schema.ts` ist das gemeinsame Zod-Schema für Browser und Server.
`src/app/actions/contact.ts` versendet per Resend-HTTP-API (kein SDK). Ohne Zugangsdaten
wird in der Entwicklung nur in die Konsole geschrieben. Mit `CONTACT_DRY_RUN=1` wird nie gesendet
(nutzen die Tests). Spam-Schutz: Honeypot-Feld. Bei viel Spam ein Rate-Limit oder Captcha ergänzen.
