/**
 * Zentrale Firmendaten von Klarpixel Webdesign.
 * TODO vor Veröffentlichung: alle mit „PLATZHALTER“ markierten Werte ersetzen
 * (Domain, Hoster).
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
    form: "Einzelunternehmen",
    /** USt-IdNr., falls vorhanden; leer lassen bei Kleinunternehmerregelung. */
    vatId: "",
    /** Hoster für die Datenschutzerklärung. PLATZHALTER: vor Veröffentlichung eintragen. */
    hosting: { name: "", address: "" },
    /** Versand des Kontaktformulars (siehe src/app/actions/contact.ts). */
    emailService: { name: "Resend, Inc.", address: "San Francisco, USA" },
    /** Postfach, in dem Anfragen ankommen (Gmail). */
    mailbox: {
      name: "Google Ireland Limited",
      address: "Gordon House, Barrow Street, Dublin 4, Irland",
    },
  },
  nav: [
    { label: "Leistungen", href: "/leistungen" },
    { label: "Ablauf", href: "/ablauf" },
    { label: "FAQ", href: "/faq" },
    { label: "Über mich", href: "/ueber-mich" },
    { label: "Kontakt", href: "/kontakt" },
  ],
  legalNav: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ],
} as const

export type SiteConfig = typeof siteConfig
