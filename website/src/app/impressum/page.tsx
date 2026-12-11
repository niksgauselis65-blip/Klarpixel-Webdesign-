import type { Metadata } from "next"

import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
}

// Einzelunternehmen ohne Handelsregistereintrag: kein Registerabschnitt.
// Die USt-ID erscheint nur, wenn sie in src/config/site.ts eingetragen ist.
export default function ImpressumPage() {
  const { name, address, contact, legal } = siteConfig

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-medium tracking-[-0.03em]">Impressum</h1>

      <div className="mt-10 grid gap-8 leading-relaxed">
        <section>
          <h2 className="text-xl font-medium">Angaben gemäß § 5 DDG</h2>
          <p className="mt-2">
            {legal.owner}
            <br />
            {name} ({legal.form})
            <br />
            {address.street}
            <br />
            {address.postalCode} {address.city}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium">Kontakt</h2>
          <p className="mt-2">
            Telefon: <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
            <br />
            E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </section>

        {legal.vatId && (
          <section>
            <h2 className="text-xl font-medium">Umsatzsteuer-ID</h2>
            <p className="mt-2">
              Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {legal.vatId}
            </p>
          </section>
        )}
      </div>
    </article>
  )
}
