import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { HeroScene } from "@/components/home/hero-scene"
import { PixelField } from "@/components/home/pixel-field"
import { LighthouseScores } from "@/components/home/lighthouse-scores"
import { SampleSite } from "@/components/home/sample-site"
import { FadeIn } from "@/components/motion/fade-in"
import {
  CtaBand,
  DarkLink,
  Num,
  SectionHeading,
  ServiceCards,
} from "@/components/sections"
import { qualities, steps } from "@/config/content"
import { lighthouse } from "@/config/lighthouse"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: {
    absolute: "Klarpixel Webdesign – Individuelle Websites für Unternehmen",
  },
  alternates: { canonical: "/" },
}

// Ruhige Faktenzeile unter dem Hero, nur Aussagen, die auch weiter unten stehen.
const facts = [
  "Kostenloses Erstgespräch",
  "Verbindliches Angebot vorab",
  "Individuell statt Baukasten",
  "Persönlich in Greven",
]

// Was eine klare Website ausmacht. Die Nummern stehen auch an den passenden
// Stellen der Beispiel-Website im Browserfenster.
const principles = [
  {
    title: "Sagt sofort, was Sie tun und wo",
    text: "Leistung und Ort stehen ganz oben, in den Worten, mit denen Ihre Kunden suchen. Wer auf der Seite landet, weiß sofort, ob er richtig ist.",
  },
  {
    title: "Ein klarer nächster Schritt",
    text: "Jede Seite führt zu einer Handlung: Ihre Kunden fragen an. Keine fünf Buttons, die um Aufmerksamkeit kämpfen.",
  },
  {
    title: "Anfrage in einer Minute",
    text: "Ein kurzes Formular mit genau den Angaben, die Sie für den Rückruf brauchen. Die Anfrage kommt direkt in Ihrem Postfach an.",
  },
  {
    title: "Anruf mit einem Fingertipp",
    text: "Auf dem Handy ist Ihre Nummer direkt anwählbar. Viele Kunden suchen unterwegs und rufen lieber an, als zu schreiben.",
  },
]

const scores = [
  { label: "Performance", value: lighthouse.mobile.performance },
  { label: "Barrierefreiheit", value: lighthouse.mobile.accessibility },
  { label: "Best Practices", value: lighthouse.mobile.bestPractices },
  { label: "SEO", value: lighthouse.mobile.seo },
]

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      {/* Abendszene aus Pixeln (Motiv), Text links auf ruhigem Himmel, die
          Beispiel-Website ragt von unten ins Bild. Liegt hinter dem Header,
          der über diesem Bereich hell wird (data-header-dark). Text nicht
          animieren, damit der LCP sofort steht. */}
      <section
        data-header-dark
        className="relative -mt-16 overflow-hidden bg-night pt-16 text-night-foreground"
      >
        <PixelField />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative z-10 pt-14 pb-8 sm:pt-20 lg:max-w-[34rem] lg:pt-24 lg:pb-16">
            <h1 className="text-[2.75rem] leading-[1.04] font-medium tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Webdesign aus Greven, das Kunden bringt
            </h1>
            <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-night-muted sm:text-xl">
              Wir gestalten und entwickeln individuelle Websites für kleine und
              mittlere Unternehmen im Münsterland: ohne Baukasten, mobil
              optimiert und so gebaut, dass Google sie versteht.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <DarkLink href="/kontakt" primary>
                Projekt anfragen
              </DarkLink>
              <DarkLink href="/leistungen">Leistungen ansehen</DarkLink>
            </div>
          </div>
          <HeroScene className="-mx-4 sm:-mx-6 lg:absolute lg:top-6 lg:right-0 lg:mx-0 lg:w-[clamp(34rem,50vw,44rem)]" />
        </div>
      </section>
      {/* Beispiel-Website: obere Hälfte noch auf dem Abendhimmel */}
      <div className="relative hidden pb-20 lg:block">
        <div
          aria-hidden="true"
          data-header-dark
          className="absolute inset-x-0 top-0 h-40 bg-night"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <SampleSite />
        </div>
      </div>

      {/* ---------- Auf einen Blick ---------- */}
      <section aria-label="Auf einen Blick" className="border-y">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
          {facts.map((f, i) => (
            <li
              key={f}
              className={cn(
                "py-5 pr-4 text-[15px] text-muted-foreground lg:py-6",
                i % 2 === 1 && "pl-4 max-lg:border-l",
                i > 1 && "max-lg:border-t",
                i > 0 && "lg:border-l lg:pl-6"
              )}
            >
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Aus Unschärfe wird Klarheit ---------- */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
        <SectionHeading
          title="Aus Unschärfe wird Klarheit"
          text="Viele Websites sagen zu viel auf einmal. Wir räumen auf, bis klar ist, was Sie anbieten und wie man Sie erreicht. Darauf achten wir bei jeder Seite."
        />
        <FadeIn>
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title}>
                <Num n={i + 1} />
                <h3 className="mt-4 text-lg font-medium">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {p.text}
                </p>
              </li>
            ))}
          </ol>
        </FadeIn>
      </section>

      {/* ---------- Leistungen ---------- */}
      <section className="border-t bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <SectionHeading
            title="Was wir für Sie übernehmen"
            text="Design, Entwicklung, die Grundlagen für Google und die Pflege danach. Alles aus einer Hand."
          />
          <div className="mt-14">
            <ServiceCards />
          </div>
          <MoreLink href="/leistungen">Alle Leistungen im Überblick</MoreLink>
        </div>
      </section>

      {/* ---------- Ablauf ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
        <SectionHeading
          title="In vier klaren Schritten online"
          text="Sie wissen jederzeit, wo Ihr Projekt steht und was als Nächstes passiert."
        />
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <FadeIn
              key={step.title}
              as="li"
              delay={i * 0.06}
              className="border-t pt-6"
            >
              <Num n={i + 1} />
              <h3 className="mt-5 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </FadeIn>
          ))}
        </ol>
        <MoreLink href="/ablauf">Der Ablauf im Detail</MoreLink>
      </section>

      {/* ---------- Qualität ---------- */}
      <section
        data-header-dark
        className="bg-ink text-white dark:border-y dark:border-border"
      >
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <SectionHeading
              title="Messbar schnell, nicht nur schön"
              text="Diese Website erreicht in Google Lighthouse am Desktop die volle Punktzahl in allen vier Kategorien, auf dem Smartphone Spitzenwerte. Denselben Anspruch haben wir an jede Website, die wir bauen."
              dark
            />
            <FadeIn>
              <LighthouseScores scores={scores} />
              <p className="mt-6 text-center text-xs text-white/60">
                Smartphone, Median mehrerer Messungen mit Google Lighthouse,{" "}
                {lighthouse.measured}
              </p>
            </FadeIn>
          </div>
          <ul className="mt-20 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {qualities.map((q, i) => (
              <li
                key={q.title}
                className={cn(
                  "pt-8 pr-6",
                  i > 0 && "lg:border-l lg:border-white/10 lg:pl-8",
                  i > 1 && "max-lg:pt-10"
                )}
              >
                <h3 className="text-lg font-medium">{q.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {q.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

function MoreLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="group mt-10 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  )
}
