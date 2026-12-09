import { siteConfig } from "@/config/site"

/** Strukturierte Daten für Google (Unternehmen, Adresse, Kontakt). */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": siteConfig.businessType,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    founder: { "@type": "Person", name: siteConfig.legal.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      postalCode: siteConfig.address.postalCode,
      addressLocality: siteConfig.address.city,
      addressCountry: siteConfig.address.country,
    },
  }

  return (
    <script
      type="application/ld+json"
      // `<` escapen, damit kein HTML in den JSON-Block eingeschleust werden kann.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
