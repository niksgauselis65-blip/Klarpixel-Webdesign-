/**
 * Zentrale Kundendaten. Pro Projekt zuerst diese Datei anpassen:
 * Name, Domain, Kontakt, Adresse und Navigation werden überall daraus gelesen
 * (Metadaten, JSON-LD, Impressum, Header, Footer, Sitemap).
 */
export const siteConfig = {
  name: "Musterfirma GmbH",
  shortName: "Musterfirma",
  description:
    "Kurze, prägnante Beschreibung des Unternehmens mit dem wichtigsten Suchbegriff und dem Ort.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.de",
  locale: "de_DE",
  /** schema.org-Typ, z. B. LocalBusiness, Dentist, Restaurant, LegalService */
  businessType: "LocalBusiness",
  contact: {
    email: "info@example.de",
    phone: "+49 30 1234567",
    phoneDisplay: "030 123 45 67",
  },
  address: {
    street: "Musterstraße 1",
    postalCode: "10115",
    city: "Berlin",
    country: "DE",
  },
  legal: {
    representative: "Max Mustermann",
    register: "Amtsgericht Berlin-Charlottenburg, HRB 000000",
    vatId: "DE000000000",
  },
  nav: [
    { label: "Leistungen", href: "/#leistungen" },
    { label: "Über uns", href: "/#ueber-uns" },
    { label: "Kontakt", href: "/#kontakt" },
  ],
  legalNav: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ],
} as const

export type SiteConfig = typeof siteConfig
