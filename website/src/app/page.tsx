import type { Metadata } from "next"
import Link from "next/link"
import {
  Accessibility,
  ArrowRight,
  ChevronDown,
  Code2,
  Gauge,
  LifeBuoy,
  Mail,
  Palette,
  Phone,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { HeroScene } from "@/components/home/hero-scene"
import { LighthouseScores } from "@/components/home/lighthouse-scores"
import { ProcessTimeline } from "@/components/home/process-timeline"
import { SampleSite } from "@/components/home/sample-site"
import {
  CareIllustration,
  DesignIllustration,
  MobileIllustration,
  SeoIllustration,
} from "@/components/home/service-illustrations"
import { FadeIn } from "@/components/motion/fade-in"
import { lighthouse } from "@/config/lighthouse"
import { siteConfig } from "@/config/site"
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

const services = [
  {
    icon: Palette,
    title: "Webdesign",
    text: "Ein Design, das zu Ihrem Unternehmen passt, statt einer Vorlage von der Stange. Farben, Schrift und Aufbau entstehen für Sie, klar strukturiert, damit Besucher sofort finden, was sie suchen.",
    illustration: <DesignIllustration />,
    className: "lg:col-span-4",
  },
  {
    icon: Code2,
    title: "Entwicklung",
    text: "Moderne, saubere Technik ohne Baukasten-Ballast. Ihre Website lädt schnell und läuft stabil.",
    illustration: <MobileIllustration />,
    className: "lg:col-span-2",
  },
  {
    icon: Search,
    title: "SEO-Grundlagen",
    text: "Struktur, Seitentitel, strukturierte Daten und Sitemap, damit Google Ihre Website versteht.",
    illustration: <SeoIllustration />,
    className: "lg:col-span-2",
  },
  {
    icon: LifeBuoy,
    title: "Betreuung",
    text: "Auch nach dem Start bleiben wir ansprechbar: für Änderungen an Inhalten, technische Updates und neue Seiten. Ihre Website wächst mit Ihrem Unternehmen.",
    illustration: <CareIllustration />,
    className: "lg:col-span-4",
  },
]

const steps = [
  {
    title: "Kennenlernen",
    text: "Im Erstgespräch klären wir Ziele, Zielgruppe und Umfang. Danach erhalten Sie ein verbindliches Angebot.",
  },
  {
    title: "Konzept & Design",
    text: "Wir entwerfen Struktur und Gestaltung und stimmen beides mit Ihnen ab, bevor eine Zeile Code entsteht.",
  },
  {
    title: "Umsetzung",
    text: "Wir entwickeln die Website, testen sie auf Smartphone, Tablet und Desktop und prüfen Ladezeit und Barrierefreiheit.",
  },
  {
    title: "Start & Betreuung",
    text: "Wir bringen die Website online und bleiben Ihr Ansprechpartner für alles, was danach kommt.",
  },
]

const scores = [
  { label: "Performance", value: lighthouse.mobile.performance },
  { label: "Barrierefreiheit", value: lighthouse.mobile.accessibility },
  { label: "Best Practices", value: lighthouse.mobile.bestPractices },
  { label: "SEO", value: lighthouse.mobile.seo },
]

const qualities = [
  {
    icon: Gauge,
    title: "Schnell",
    text: "Jede Website wird mit Google Lighthouse geprüft. Unser Ziel: mindestens 95 von 100 Punkten.",
  },
  {
    icon: Smartphone,
    title: "Mobil zuerst",
    text: "Gestaltet fürs Smartphone, wo die meisten Ihrer Besucher sind, getestet auf allen Bildschirmgrößen.",
  },
  {
    icon: Accessibility,
    title: "Barrierearm",
    text: "Gute Kontraste, Tastaturbedienung und klare Struktur, damit alle Menschen Ihre Website nutzen können.",
  },
  {
    icon: ShieldCheck,
    title: "Datenschutz",
    text: "Schriften werden selbst ausgeliefert, keine Tracker ohne Einwilligung. Impressum und Datenschutz gehören dazu.",
  },
]

const faqs = [
  {
    q: "Was kostet eine Website?",
    a: "Das hängt vom Umfang ab, also von Anzahl der Seiten, Funktionen und Inhalten. Nach einem kostenlosen Erstgespräch erhalten Sie ein verbindliches Angebot, damit Sie genau wissen, woran Sie sind.",
  },
  {
    q: "Wie lange dauert es bis zur fertigen Website?",
    a: "Das richtet sich nach Umfang und danach, wie schnell Texte und Bilder vorliegen. Einen konkreten Zeitplan legen wir gemeinsam im Angebot fest.",
  },
  {
    q: "Nutzen Sie Baukästen wie WordPress-Themes oder Wix?",
    a: "Nein. Jede Website wird individuell gestaltet und mit modernen Werkzeugen entwickelt. Das sorgt für kurze Ladezeiten und ein Design, das wirklich zu Ihnen passt.",
  },
  {
    q: "Wird meine Website bei Google gefunden?",
    a: "Wir legen die technischen Grundlagen dafür: saubere Struktur, Seitentitel und Beschreibungen, strukturierte Daten, Sitemap und schnelle Ladezeiten. Wie weit oben Sie erscheinen, hängt zusätzlich von Inhalten und Wettbewerb ab. Feste Platzierungen kann seriös niemand versprechen.",
  },
  {
    q: "Was brauchen Sie von mir?",
    a: "Vor allem Ihr Wissen über Ihr Unternehmen und Ihre Kunden. Texte, Fotos und Logo können Sie mitbringen. Wir sagen Ihnen genau, was wann gebraucht wird.",
  },
]

export default function HomePage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* ---------- Hero ---------- */}
      {/* Abendszene aus Pixeln (Motiv), Text links auf ruhigem Himmel, die
          Beispiel-Website ragt von unten ins Bild. Liegt hinter dem Header,
          der über diesem Bereich hell wird (data-header-dark). Text nicht
          animieren, damit der LCP sofort steht. */}
      <section
        data-header-dark
        className="relative -mt-16 overflow-hidden bg-night pt-16 text-night-foreground"
      >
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
              <Link
                href="#kontakt"
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-night-foreground px-6 text-base font-medium text-night transition-colors hover:bg-white focus-visible:ring-[3px] focus-visible:ring-white/40 focus-visible:outline-none active:scale-[0.98]"
              >
                Projekt anfragen
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="#leistungen"
                className="inline-flex h-12 items-center rounded-lg border border-white/10 bg-night-raised px-6 text-base font-medium transition-colors hover:bg-[#232836] focus-visible:ring-[3px] focus-visible:ring-white/40 focus-visible:outline-none active:scale-[0.98]"
              >
                Leistungen ansehen
              </Link>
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
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded-[6px] bg-primary font-mono text-xs text-white"
                >
                  {i + 1}
                </span>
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
      <section id="leistungen" className="border-t bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <SectionHeading
            title="Was wir für Sie übernehmen"
            text="Design, Entwicklung, die Grundlagen für Google und die Pflege danach. Alles aus einer Hand."
          />
          <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {services.map((s, i) => (
              <FadeIn
                key={s.title}
                as="li"
                delay={(i % 2) * 0.08}
                className={s.className}
              >
                <div className="flex h-full flex-col gap-8 rounded-3xl border bg-card p-7 sm:p-8">
                  {s.illustration}
                  <div className="mt-auto">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                        <s.icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-xl font-semibold">{s.title}</h3>
                    </div>
                    <p className="mt-3 text-muted-foreground">{s.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Ablauf ---------- */}
      <section
        id="ablauf"
        className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
      >
        <SectionHeading
          title="In vier klaren Schritten online"
          text="Sie wissen jederzeit, wo Ihr Projekt steht und was als Nächstes passiert."
        />
        <ProcessTimeline steps={steps} />
      </section>

      {/* ---------- Qualität ---------- */}
      <section className="bg-ink text-white">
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
          <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {qualities.map((q) => (
              <li
                key={q.title}
                className="bg-ink/95 p-7 transition-colors duration-300 hover:bg-[#1a1c26]"
              >
                <q.icon className="size-6 text-[#8b9cff]" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{q.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {q.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section
        id="faq"
        className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:py-32 lg:gap-20"
      >
        <div className="md:sticky md:top-28 md:self-start">
          <SectionHeading
            title="Häufige Fragen"
            text="Ihre Frage ist nicht dabei? Rufen Sie an oder schreiben Sie uns."
          />
          <ContactLinks className="mt-8 hidden md:grid" />
        </div>
        <FadeIn>
          {/* Natives <details>: funktioniert ohne JavaScript, die Browsersuche
              findet auch zugeklappte Antworten; `name` lässt immer nur eine
              Antwort offen. */}
          <div className="grid gap-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                name="faq"
                className="kp-details group rounded-2xl border bg-card px-6 transition-colors open:border-ink/20"
              >
                <summary className="-mx-2 flex cursor-pointer list-none items-start justify-between gap-4 rounded-lg px-2 py-5 text-left text-base font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="pb-5 text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ---------- Kontakt ---------- */}
      <section id="kontakt" className="border-t bg-muted">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 md:grid-cols-[1fr_1.35fr] md:py-32">
          <div>
            <SectionHeading
              title="Lassen Sie uns über Ihr Projekt sprechen"
              text="Erzählen Sie kurz von Ihrem Vorhaben. Wir melden uns und vereinbaren ein unverbindliches Erstgespräch."
            />
            <ol className="mt-10 grid gap-4">
              {[
                "Sie schreiben uns, worum es geht",
                "Wir vereinbaren ein kostenloses Erstgespräch",
                "Sie erhalten ein verbindliches Angebot",
              ].map((t, i) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-background text-sm font-semibold text-primary shadow-sm">
                    {i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
            <ContactLinks className="mt-10" />
          </div>
          <FadeIn>
            <div className="rounded-3xl border bg-card p-6 shadow-[0_1px_2px_rgb(18_19_26/0.04),0_16px_40px_-24px_rgb(18_19_26/0.18)] sm:p-9">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

function SectionHeading({
  title,
  text,
  dark,
  className,
}: {
  title: string
  text?: string
  dark?: boolean
  className?: string
}) {
  return (
    <FadeIn className={cn("max-w-2xl", className)}>
      <h2 className="text-3xl leading-[1.1] font-medium tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            dark ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {text}
        </p>
      )}
    </FadeIn>
  )
}

function ContactLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-3 font-medium", className)}>
      <li>
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="inline-flex items-center gap-2 break-all underline-offset-4 hover:underline"
        >
          <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {siteConfig.contact.email}
        </a>
      </li>
      <li>
        <a
          href={`tel:${siteConfig.contact.phone}`}
          className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
        >
          <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {siteConfig.contact.phoneDisplay}
        </a>
      </li>
    </ul>
  )
}
