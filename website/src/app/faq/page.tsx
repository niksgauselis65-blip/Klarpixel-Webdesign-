import type { Metadata } from "next"

import { FadeIn } from "@/components/motion/fade-in"
import {
  ContactLinks,
  CtaBand,
  FaqList,
  JsonLdScript,
  PageHero,
} from "@/components/sections"
import { faqs } from "@/config/content"

export const metadata: Metadata = {
  title: "Häufige Fragen zu Kosten, Dauer und Ablauf",
  description:
    "Was kostet eine Website, wie lange dauert es und wird sie bei Google gefunden? Antworten auf die häufigsten Fragen an Klarpixel Webdesign aus Greven.",
  alternates: { canonical: "/faq" },
}

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <>
      <JsonLdScript data={faqJsonLd} />
      <PageHero
        crumbs={[{ label: "FAQ", href: "/faq" }]}
        title="Häufige Fragen"
        lead="Kosten, Dauer, Technik und Google: die Antworten auf die Fragen, die uns am häufigsten gestellt werden."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-32 lg:gap-20">
        <FadeIn>
          <FaqList items={faqs} />
        </FadeIn>
        <aside className="md:sticky md:top-28 md:self-start">
          <h2 className="text-xl font-medium">Ihre Frage ist nicht dabei?</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Rufen Sie an oder schreiben Sie uns. Wir antworten persönlich.
          </p>
          <ContactLinks className="mt-6" />
        </aside>
      </section>

      <CtaBand />
    </>
  )
}
