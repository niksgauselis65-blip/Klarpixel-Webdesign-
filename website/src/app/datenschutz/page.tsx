import type { Metadata } from "next"

import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  alternates: { canonical: "/datenschutz" },
}

// PLATZHALTER – keine gültige Datenschutzerklärung.
// Pro Kunde mit einem Generator oder Rechtsberatung erstellen. Zu nennen sind
// mindestens: Verantwortlicher, Hosting, Server-Logs, Kontaktformular samt
// E-Mail-Dienst (z. B. Resend), Betroffenenrechte.
export default function DatenschutzPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-medium tracking-[-0.03em]">
        Datenschutzerklärung
      </h1>

      <div className="mt-10 grid gap-8 leading-relaxed">
        <section>
          <h2 className="text-xl font-medium">Verantwortlicher</h2>
          <p className="mt-2">
            {siteConfig.legal.owner}, {siteConfig.name},{" "}
            {siteConfig.address.street}, {siteConfig.address.postalCode}{" "}
            {siteConfig.address.city}, E-Mail: {siteConfig.contact.email}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium">Hinweis</h2>
          <p className="mt-2 text-muted-foreground">
            Dieser Text ist ein Platzhalter und muss vor der Veröffentlichung
            durch eine vollständige Datenschutzerklärung ersetzt werden.
          </p>
        </section>
      </div>
    </article>
  )
}
