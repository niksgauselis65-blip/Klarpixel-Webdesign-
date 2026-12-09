# Klarpixel Webdesign – Website

Die eigene Website von Klarpixel, gebaut aus der [Projektvorlage](../vorlage/README.md)
mit dem [Logo](../marke/README.md).

## Vor der Veröffentlichung

- [ ] `src/config/site.ts`: alle mit `PLATZHALTER` markierten Werte (Domain, E-Mail, Telefon, Adresse, Rechtsangaben)
- [ ] Datenschutzerklärung vollständig erstellen (`src/app/datenschutz/page.tsx`)
- [ ] Impressum prüfen: USt-ID bzw. Hinweis auf Kleinunternehmerregelung, ggf. Handelsregister
- [ ] Texte prüfen, besonders Leistungen „Betreuung“ und FAQ (Angebot, Erstgespräch)
- [ ] Resend-Konto anlegen, Absender-Domain bestätigen, `.env.local` befüllen (siehe `.env.example`)
- [ ] Hosting einrichten und `NEXT_PUBLIC_SITE_URL` setzen

## Befehle

Wie in der Vorlage: `npm run dev`, `npm run build`, `npm run check`, `npm run lighthouse`.

Übernommener Fremdcode und Schriften: [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
