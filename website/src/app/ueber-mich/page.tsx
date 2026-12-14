import type { Metadata } from "next"
import Link from "next/link"

import { FadeIn } from "@/components/motion/fade-in"
import {
  CtaBand,
  DarkLink,
  JsonLdScript,
  Num,
  PageHero,
  SectionHeading,
} from "@/components/sections"
import { lighthouse } from "@/config/lighthouse"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Über mich: Niks Gauselis, Webdesigner aus Greven",
  description:
    "Ich bin Niks, 19, aus Greven. Mit Klarpixel baue ich individuelle Websites für Unternehmen im Münsterland: ein Ansprechpartner von der ersten Frage bis nach dem Start.",
  alternates: { canonical: "/ueber-mich" },
}

// Nur echte Angaben: Name, Alter, Ort, Rechtsform. Keine erfundenen
// Abschlüsse, Berufsjahre oder Kundenzahlen (irreführende Werbung).
const AGE = 19

const ways = [
  {
    title: "Ein Ansprechpartner",
    text: "Sie sprechen immer mit mir. Kein Vertrieb, der etwas verspricht, das andere dann umsetzen müssen, kein Ticketsystem.",
  },
  {
    title: "Klar statt kompliziert",
    text: "Ich erkläre ohne Fachchinesisch, was ich mache und warum. Sie entscheiden, ich setze um.",
  },
  {
    title: "Ehrlich",
    text: "Ein verbindliches Angebot, bevor es losgeht, und keine Versprechen wie „Platz 1 bei Google“. Was ich nicht halten kann, sage ich nicht zu.",
  },
  {
    title: "Nah dran",
    text: "Klarpixel sitzt in Greven. Für ein Gespräch im Münsterland komme ich gern vorbei, alles andere klappt per Telefon und E-Mail.",
  },
]

export default function UeberMichPage() {
  const { legal, address } = siteConfig
  const firstName = legal.owner.split(" ")[0]

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `Über ${legal.owner}`,
    url: new URL("/ueber-mich", siteConfig.url).toString(),
    mainEntity: {
      "@type": "Person",
      name: legal.owner,
      jobTitle: "Webdesigner",
      worksFor: { "@type": siteConfig.businessType, name: siteConfig.name },
      address: {
        "@type": "PostalAddress",
        addressLocality: address.city,
        addressCountry: address.country,
      },
    },
  }

  const facts = [
    ["Name", legal.owner],
    ["Alter", `${AGE} Jahre`],
    ["Ort", `${address.city}, Münsterland`],
    ["Unternehmen", `${siteConfig.name} (${legal.form})`],
    ["Schwerpunkt", "Websites für kleine und mittlere Unternehmen"],
  ]

  return (
    <>
      <JsonLdScript data={personJsonLd} />
      <PageHero
        crumbs={[{ label: "Über mich", href: "/ueber-mich" }]}
        title={`Hallo, ich bin ${firstName}.`}
        lead={`Ich bin ${AGE}, komme aus ${address.city} und baue mit Klarpixel Websites für Unternehmen aus dem Münsterland. Bei mir haben Sie von der ersten Frage bis nach dem Start denselben Ansprechpartner.`}
      >
        <DarkLink href="/kontakt" primary>
          Kennenlernen
        </DarkLink>
        <DarkLink href="/leistungen">Was ich mache</DarkLink>
      </PageHero>

      {/* ---------- Warum Klarpixel ---------- */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <SectionHeading title="Warum es Klarpixel gibt" />
          <FadeIn className="mt-8 grid max-w-2xl gap-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Viele Betriebe hier haben eine Website, die auf dem Handy kaum zu
              bedienen ist, bei Google nicht auftaucht oder seit Jahren niemand
              mehr angefasst hat. Manche haben gar keine. Dabei suchen ihre
              Kunden genau dort zuerst.
            </p>
            <p>
              Die Alternativen sind oft unbefriedigend: Baukästen, bei denen
              jede Seite gleich aussieht, oder Agenturen, die für kleine
              Betriebe zu groß und zu teuer sind. Klarpixel ist mein Weg
              dazwischen: individuell gestaltet, sauber gebaut und persönlich
              betreut.
            </p>
            <p>
              Der Name ist das Ziel: Aus vielen unscharfen Pixeln wird ein
              klares Bild. Eine gute Website sagt sofort, was Sie anbieten, und
              macht es leicht, Sie zu erreichen.
            </p>
          </FadeIn>
        </div>

        {/* Steckbrief statt Foto: nur echte Angaben */}
        <FadeIn className="lg:pt-4">
          <div className="rounded-[20px] border bg-card p-6 sm:p-8">
            <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Steckbrief
            </p>
            <dl className="mt-6 grid gap-5">
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-t pt-4">
                  <dt className="font-mono text-xs text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-lg font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>
      </section>

      {/* ---------- Wie ich arbeite ---------- */}
      <section className="border-t bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <SectionHeading
            title="Wie ich arbeite"
            text="Vier Dinge, auf die Sie sich verlassen können."
          />
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {ways.map((w, i) => (
              <FadeIn key={w.title} as="li" delay={(i % 2) * 0.06}>
                <Num n={i + 1} />
                <h3 className="mt-4 text-lg font-medium">{w.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                  {w.text}
                </p>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Alter ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <SectionHeading title={`Erst ${AGE}?`} />
          <FadeIn className="grid max-w-2xl gap-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Ja. Ich bin mit dem Internet aufgewachsen und arbeite mit den
              Werkzeugen, mit denen heute moderne Websites entstehen. Vor allem
              habe ich Zeit und Lust, Ihr Projekt richtig gut zu machen.
            </p>
            <p>
              Am Ende zählt das Ergebnis, und das können Sie prüfen: Diese
              Website habe ich selbst gestaltet und gebaut. In Google Lighthouse
              erreicht sie am Desktop {lighthouse.desktop.performance} von 100
              Punkten bei der Geschwindigkeit, auf dem Smartphone{" "}
              {lighthouse.mobile.performance}.{" "}
              <Link
                href="/leistungen"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Was ich für Sie bauen kann
              </Link>
            </p>
          </FadeIn>
        </div>
      </section>

      <CtaBand
        title="Lernen wir uns kennen"
        text="Erzählen Sie mir kurz von Ihrem Vorhaben. Das Erstgespräch ist kostenlos, danach erhalten Sie ein verbindliches Angebot."
      />
    </>
  )
}
