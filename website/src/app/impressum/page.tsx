import type { Metadata } from "next"

import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
}

// Vorlage – vor Veröffentlichung mit dem Kunden prüfen und ggf. rechtlich
// prüfen lassen (Rechtsform, Aufsichtsbehörde, Kammer usw. ergänzen).
export default function ImpressumPage() {
  const { name, address, contact, legal } = siteConfig

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-semibold">Impressum</h1>

      <div className="mt-10 grid gap-8 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold">Angaben gemäß § 5 DDG</h2>
          <p className="mt-2">
            {name}
            <br />
            {address.street}
            <br />
            {address.postalCode} {address.city}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Vertreten durch</h2>
          <p className="mt-2">{legal.representative}</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Kontakt</h2>
          <p className="mt-2">
            Telefon: {contact.phoneDisplay}
            <br />
            E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Registereintrag</h2>
          <p className="mt-2">{legal.register}</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Umsatzsteuer-ID</h2>
          <p className="mt-2">
            Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {legal.vatId}
          </p>
        </section>
      </div>
    </article>
  )
}
