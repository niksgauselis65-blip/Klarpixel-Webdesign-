/**
 * Zentrale Firmendaten von Klarpixel Webdesign.
 * TODO vor Veröffentlichung: alle mit „PLATZHALTER“ markierten Werte ersetzen.
 * Diese Daten erscheinen öffentlich (Impressum, Footer, strukturierte Daten).
 */
export const siteConfig = {
  name: "Klarpixel Webdesign",
  shortName: "Klarpixel",
  description:
    "Klarpixel gestaltet und entwickelt individuelle Websites für kleine und mittlere Unternehmen: schnell, mobil optimiert und gut bei Google auffindbar.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.klarpixel.de", // PLATZHALTER: Domain
  locale: "de_DE",
  businessType: "ProfessionalService",
  contact: {
    email: "kontakt-klarpixel@gmail.com",
    phone: "+4915237712324",
    phoneDisplay: "+49 1523 7712324",
  },
  address: {
    street: "Sachsenstraße 12",
    postalCode: "48268",
    city: "Greven",
    country: "DE",
  },
  legal: {
    /** Inhaber (Einzelunternehmen): voller Name gehört ins Impressum. */
    owner: "Niks Gauselis",
    register: "Nicht eingetragen", // PLATZHALTER: ggf. Handelsregister
    vatId: "PLATZHALTER", // oder Hinweis auf Kleinunternehmerregelung
  },
  nav: [
    { label: "Leistungen", href: "/#leistungen" },
    { label: "Ablauf", href: "/#ablauf" },
    { label: "FAQ", href: "/#faq" },
    { label: "Kontakt", href: "/#kontakt" },
  ],
  legalNav: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ],
} as const

export type SiteConfig = typeof siteConfig
