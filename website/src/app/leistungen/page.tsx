import type { Metadata } from "next"

import {
  CtaBand,
  DarkLink,
  PageHero,
  SectionHeading,
  ServiceCards,
} from "@/components/sections"
import { qualities } from "@/config/content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Leistungen: Webdesign, Entwicklung, SEO und Betreuung",
  description:
    "Webdesign, Entwicklung, SEO-Grundlagen und Betreuung aus einer Hand: individuelle Websites für kleine und mittlere Unternehmen in Greven und im Münsterland.",
  alternates: { canonical: "/leistungen" },
}

export default function LeistungenPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Leistungen", href: "/leistungen" }]}
        title="Leistungen für Ihre Website"
        lead="Design, Entwicklung, die Grundlagen für Google und die Pflege danach. Alles aus einer Hand, für kleine und mittlere Unternehmen im Münsterland."
      >
        <DarkLink href="/kontakt" primary>
          Projekt anfragen
        </DarkLink>
        <DarkLink href="/ablauf">So läuft es ab</DarkLink>
      </PageHero>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <SectionHeading
            title="Was wir für Sie übernehmen"
            text="Jede Leistung hat eine eigene Seite mit allen Details."
          />
          <div className="mt-14">
            <ServiceCards />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
        <SectionHeading
          title="In jeder Website enthalten"
          text="Diese Punkte sind kein Zusatzpaket, sondern unser Anspruch an jede Website."
        />
        <ul className="mt-14 grid border-t sm:grid-cols-2 lg:grid-cols-4">
          {qualities.map((q, i) => (
            <li
              key={q.title}
              className={cn(
                "pt-8 pr-6",
                i > 0 && "lg:border-l lg:pl-8",
                i > 1 && "max-lg:pt-10"
              )}
            >
              <h3 className="text-lg font-medium">{q.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {q.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
