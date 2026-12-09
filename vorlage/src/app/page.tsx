import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Gauge, Palette, ShieldCheck } from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { FadeIn } from "@/components/motion/fade-in"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

// Platzhalter-Inhalte: pro Kunde komplett ersetzen.
const services = [
  {
    icon: Palette,
    title: "Leistung eins",
    text: "Kurze Beschreibung der Leistung mit dem Nutzen für den Kunden.",
  },
  {
    icon: Gauge,
    title: "Leistung zwei",
    text: "Kurze Beschreibung der Leistung mit dem Nutzen für den Kunden.",
  },
  {
    icon: ShieldCheck,
    title: "Leistung drei",
    text: "Kurze Beschreibung der Leistung mit dem Nutzen für den Kunden.",
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero: nicht animieren, damit der LCP sofort sichtbar ist. */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
        <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
          {siteConfig.address.city}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold sm:text-5xl md:text-6xl">
          Klare Hauptaussage mit dem wichtigsten Suchbegriff
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Ein bis zwei Sätze, die erklären, was das Unternehmen anbietet und
          warum man sich melden sollte.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href="#kontakt">
              Jetzt anfragen <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#leistungen">Leistungen ansehen</Link>
          </Button>
        </div>
      </section>

      <section id="leistungen" className="border-t bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold sm:text-4xl">Leistungen</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.title}>
                <FadeIn
                  delay={index * 0.08}
                  className="h-full rounded-xl border bg-card p-6"
                >
                  <service.icon
                    className="size-6 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-lg font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{service.text}</p>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ueber-uns" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <FadeIn className="grid gap-8 md:grid-cols-2 md:items-center">
          <h2 className="text-3xl font-semibold sm:text-4xl">Über uns</h2>
          <p className="text-lg text-muted-foreground">
            Wer steht hinter dem Unternehmen, was macht es besonders, seit wann
            gibt es es? Echte Fotos (über next/image) wirken hier am besten.
          </p>
        </FadeIn>
      </section>

      <section id="kontakt" className="border-t bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Kontakt</h2>
            <p className="mt-4 text-muted-foreground">
              Schreiben Sie uns oder rufen Sie an unter{" "}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="font-medium text-foreground underline underline-offset-4"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
