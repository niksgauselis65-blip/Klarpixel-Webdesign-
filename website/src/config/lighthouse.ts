/**
 * Lighthouse-Werte dieser Website (mobil, Produktions-Build, Median aus
 * mehreren Messungen; die mobile Performance schwankt von Lauf zu Lauf um
 * einige Punkte). Werden auf der Startseite angezeigt und müssen stimmen:
 * nach größeren Änderungen mehrmals neu messen (`npm run lighthouse`) und hier
 * anpassen.
 */
export const lighthouse = {
  measured: "Dezember 2026",
  mobile: {
    performance: 99,
    accessibility: 100,
    bestPractices: 100,
    seo: 100,
  },
  desktop: {
    performance: 100,
    accessibility: 100,
    bestPractices: 100,
    seo: 100,
  },
} as const
