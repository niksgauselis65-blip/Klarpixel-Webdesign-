import type { Metadata } from "next"
import { MapPin } from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { FadeIn } from "@/components/motion/fade-in"
import { ContactLinks, Num, PageHero } from "@/components/sections"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Kontakt: Projekt anfragen",
  description:
    "Erzählen Sie kurz von Ihrem Vorhaben: per Formular, E-Mail oder Telefon. Kostenloses Erstgespräch und verbindliches Angebot von Klarpixel aus Greven.",
  alternates: { canonical: "/kontakt" },
}

export default function KontaktPage() {
  const { address } = siteConfig

  return (
    <>
      <PageHero
        crumbs={[{ label: "Kontakt", href: "/kontakt" }]}
        title="Lassen Sie uns über Ihr Projekt sprechen"
        lead="Erzählen Sie kurz von Ihrem Vorhaben. Ich melde mich und wir vereinbaren ein unverbindliches Erstgespräch."
      />

      <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.35fr] md:py-28">
          <div>
            <h2 className="text-2xl font-medium tracking-[-0.02em]">
              So geht es weiter
            </h2>
            <ol className="mt-6 grid gap-4">
              {[
                "Sie schreiben mir, worum es geht",
                "Wir vereinbaren ein kostenloses Erstgespräch",
                "Sie erhalten ein verbindliches Angebot",
              ].map((t, i) => (
                <li key={t} className="flex items-center gap-3">
                  <Num n={i + 1} />
                  {t}
                </li>
              ))}
            </ol>
            <h2 className="mt-12 text-2xl font-medium tracking-[-0.02em]">
              Direkter Draht
            </h2>
            <ContactLinks className="mt-6" />
            <p className="mt-3 flex items-start gap-2 font-medium">
              <MapPin
                className="mt-1 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              {address.street}, {address.postalCode} {address.city}
            </p>
          </div>
          <FadeIn>
            <div className="rounded-[20px] border bg-card p-6 sm:p-9">
              <h2 className="sr-only">Kontaktformular</h2>
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
