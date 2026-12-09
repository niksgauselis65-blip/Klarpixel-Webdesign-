/**
 * Zentrale Firmendaten von Klarpixel Webdesign.
 * TODO vor Veröffentlichung: alle mit „PLATZHALTER“ markierten Werte ersetzen.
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
    email: "hallo@klarpixel.de", // PLATZHALTER
    phone: "+49 000 0000000", // PLATZHALTER
    phoneDisplay: "0000 000 0000", // PLATZHALTER
  },
  address: {
    street: "Straße Hausnummer", // PLATZHALTER
    postalCode: "00000", // PLATZHALTER
    city: "Ort", // PLATZHALTER
    country: "DE",
  },
  legal: {
    representative: "Vorname Nachname", // PLATZHALTER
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
