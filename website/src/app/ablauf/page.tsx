import type { Metadata } from "next"
import Link from "next/link"

import { FadeIn } from "@/components/motion/fade-in"
import {
  CtaBand,
  DarkLink,
  Num,
  PageHero,
  SectionHeading,
} from "@/components/sections"
import { needs, steps } from "@/config/content"

export const metadata: Metadata = {
  title: "Ablauf: in vier Schritten zur neuen Website",
  description:
    "Vom kostenlosen Erstgespräch über Konzept und Design bis zum Start: So entsteht Ihre Website bei Klarpixel, mit verbindlichem Angebot vorab.",
  alternates: { canonical: "/ablauf" },
}

export default function AblaufPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Ablauf", href: "/ablauf" }]}
        title="In vier klaren Schritten online"
        lead="Sie wissen jederzeit, wo Ihr Projekt steht und was als Nächstes passiert. Bevor Sie sich entscheiden, erhalten Sie ein verbindliches Angebot."
      >
        <DarkLink href="/kontakt" primary>
          Erstgespräch anfragen
        </DarkLink>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
        <ol className="border-t">
          {steps.map((step, i) => (
            <FadeIn
              key={step.title}
              as="li"
              className="grid gap-6 border-b py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12 md:py-14"
            >
              <div className="flex items-start gap-5">
                <Num n={i + 1} />
                <div>
                  <h2 className="text-2xl leading-6 font-medium tracking-[-0.02em] sm:text-3xl sm:leading-8">
                    {step.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </div>
              <ul className="grid gap-3 md:pt-1">
                {step.details.map((d) => (
                  <li key={d} className="flex gap-3 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-[2px] bg-foreground/40"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </ol>
      </section>

      <section className="border-t bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <SectionHeading
            title="Was wir von Ihnen brauchen"
            text="Weniger, als Sie vielleicht denken. Was wann gebraucht wird, sagen wir Ihnen rechtzeitig."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {needs.map((n, i) => (
              <FadeIn
                key={n.title}
                as="li"
                delay={i * 0.06}
                className="rounded-[20px] border bg-card p-6"
              >
                <h3 className="text-lg font-medium">{n.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {n.text}
                </p>
              </FadeIn>
            ))}
          </ul>
          <p className="mt-10 text-muted-foreground">
            Noch Fragen?{" "}
            <Link
              href="/faq"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Zu den häufigen Fragen
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
