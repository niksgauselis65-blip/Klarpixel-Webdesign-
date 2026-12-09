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
  Sparkles,
} from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { FocusShowcase } from "@/components/home/focus-showcase"
import { HeroBackground } from "@/components/home/hero-background"
import { HeroVisual } from "@/components/home/hero-visual"
import { LighthouseScores } from "@/components/home/lighthouse-scores"
import { ProcessTimeline } from "@/components/home/process-timeline"
import {
  CareIllustration,
  CodeIllustration,
  DesignIllustration,
  SeoIllustration,
} from "@/components/home/service-illustrations"
import { SpotlightCard } from "@/components/home/spotlight-card"
import { Marquee } from "@/components/magicui/marquee"
import { FadeIn } from "@/components/motion/fade-in"
import { Button } from "@/components/ui/button"
import { lighthouse } from "@/config/lighthouse"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: {
    absolute: "Klarpixel Webdesign – Individuelle Websites für Unternehmen",
  },
  alternates: { canonical: "/" },
}

const keywords = [
  "Unternehmenswebsites",
  "Landingpages",
  "Onepager",
  "Website-Relaunch",
  "Mobile First",
  "SEO-Grundlagen",
  "Barrierefreiheit",
  "Kontaktformulare",
  "Performance",
]

const services = [
  {
    icon: Palette,
    title: "Webdesign",
    text: "Ein Design, das zu Ihrem Unternehmen passt, statt einer Vorlage von der Stange. Farben, Schrift und Aufbau entstehen für Sie, klar strukturiert, damit Besucher sofort finden, was sie suchen.",
    illustration: <DesignIllustration />,
    className: "md:col-span-4",
  },
  {
    icon: Code2,
    title: "Entwicklung",
    text: "Moderne, saubere Technik ohne Baukasten-Ballast. Ihre Website lädt schnell und läuft stabil.",
    illustration: <CodeIllustration />,
    className: "md:col-span-2",
  },
  {
    icon: Search,
    title: "SEO-Grundlagen",
    text: "Struktur, Seitentitel, strukturierte Daten und Sitemap, damit Google Ihre Website versteht.",
    illustration: <SeoIllustration />,
    className: "md:col-span-2",
  },
  {
    icon: LifeBuoy,
    title: "Betreuung",
    text: "Auch nach dem Start bleiben wir ansprechbar: für Änderungen an Inhalten, technische Updates und neue Seiten. Ihre Website wächst mit Ihrem Unternehmen.",
    illustration: <CareIllustration />,
    className: "md:col-span-4",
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
      {/* Liegt hinter dem (anfangs transparenten) Header. Text nicht per JS
          animieren, damit der LCP sofort steht. */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <HeroBackground />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 md:grid-cols-[1.25fr_1fr] md:pt-24 md:pb-28 lg:gap-20">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border bg-background/80 py-1 pr-3.5 pl-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
              <span className="relative flex size-5 items-center justify-center rounded-full bg-accent">
                <span className="absolute size-2 animate-ping rounded-[3px] bg-primary/60 motion-reduce:hidden" />
                <span className="relative size-2 rounded-[3px] bg-primary" />
              </span>
              Webdesign &amp; Entwicklung
            </p>
            <h1 className="mt-7 text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              Websites, die{" "}
              <span className="kp-sharpen relative text-primary">
                klar
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[0.12em] w-full rounded-full bg-primary/25"
                />
              </span>{" "}
              wirken und schnell laden.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Klarpixel gestaltet und entwickelt individuelle Websites für
              kleine und mittlere Unternehmen. Ohne Baukasten, mobil optimiert
              und so gebaut, dass Google sie versteht.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="group h-12 px-6 text-base">
                <Link href="#kontakt">
                  Projekt anfragen
                  <ArrowRight
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 bg-background/80 px-6 text-base backdrop-blur"
              >
                <Link href="#leistungen">Leistungen ansehen</Link>
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {[
                { icon: Sparkles, text: "Individuelles Design" },
                { icon: Smartphone, text: "Mobil optimiert" },
                { icon: ShieldCheck, text: "DSGVO-freundlich" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2">
                  <Icon className="size-4 text-primary" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* ---------- Laufband (Magic UI) ---------- */}
      <section aria-label="Was wir bauen" className="border-y bg-background">
        <ul className="sr-only">
          {keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
        <Marquee
          aria-hidden="true"
          pauseOnHover
          repeat={3}
          className="[mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)] py-5 [--duration:45s] [--gap:2.5rem] motion-reduce:[&>div]:[animation-play-state:paused]"
        >
          {keywords.map((k, i) => (
            <span
              key={k}
              className="flex items-center gap-10 text-lg font-medium whitespace-nowrap text-foreground/70"
            >
              {k}
              <span
                className="size-2 rounded-[3px] bg-primary"
                style={{ opacity: [0.3, 0.6, 1][i % 3] }}
              />
            </span>
          ))}
        </Marquee>
      </section>

      {/* ---------- Showcase: Aus Unschärfe wird Klarheit ---------- */}
      <section className="overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-6 md:pt-32">
          <SectionHeading
            eyebrow="Unser Anspruch"
            title="Aus Unschärfe wird Klarheit."
            text="Viele Websites wirken überladen und unklar. Wir bringen Ihr Angebot auf den Punkt: aufgeräumt, schnell und so gestaltet, dass Besucher zu Kunden werden."
            className="mx-auto text-center"
          />
          <div className="mt-16">
            <FocusShowcase />
          </div>
        </div>
      </section>

      {/* ---------- Leistungen ---------- */}
      <section id="leistungen" className="border-t bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <SectionHeading
            eyebrow="Leistungen"
            title="Alles für Ihre Website aus einer Hand"
            text="Von der ersten Idee bis zur fertigen Website und darüber hinaus."
          />
          <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
            {services.map((s, i) => (
              <FadeIn
                key={s.title}
                as="li"
                delay={(i % 2) * 0.08}
                className={s.className}
              >
                <SpotlightCard>
                  <div className="flex h-full flex-col gap-8 p-7 sm:p-8">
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
                </SpotlightCard>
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
          eyebrow="Ablauf"
          title="In vier klaren Schritten online"
          text="Sie wissen jederzeit, wo Ihr Projekt steht und was als Nächstes passiert."
        />
        <ProcessTimeline steps={steps} />
      </section>

      {/* ---------- Qualität ---------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(60%_60%_at_50%_0%,white,transparent)] bg-[size:56px_56px]"
        />
        <div
          aria-hidden="true"
          className="absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <SectionHeading
              eyebrow="Qualität"
              title="Messbar schnell. Nicht nur schön."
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
        className="mx-auto max-w-3xl px-4 py-24 sm:px-6 md:py-32"
      >
        <SectionHeading
          eyebrow="FAQ"
          title="Häufige Fragen"
          className="mx-auto text-center"
        />
        <FadeIn className="mt-12">
          {/* Natives <details>: funktioniert ohne JavaScript, die Browsersuche
              findet auch zugeklappte Antworten; `name` lässt immer nur eine
              Antwort offen. */}
          <div className="grid gap-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                name="faq"
                className="kp-details group rounded-2xl border bg-card px-6 transition-[border-color,box-shadow] open:border-primary/30 open:shadow-[0_20px_50px_-30px_rgb(61_90_254/0.4)]"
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
      <section
        id="kontakt"
        className="relative overflow-hidden border-t bg-muted"
      >
        <div
          aria-hidden="true"
          className="absolute -right-40 bottom-0 size-[36rem] rounded-full bg-primary/10 blur-[120px]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 md:grid-cols-[1fr_1.35fr] md:py-32">
          <div>
            <SectionHeading
              eyebrow="Kontakt"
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
            <ul className="mt-10 grid gap-3 font-medium">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 break-all underline-offset-4 hover:underline"
                >
                  <Mail
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <Phone
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <FadeIn>
            <div className="kp-glow-border rounded-3xl p-6 shadow-[0_40px_80px_-40px_rgb(18_19_26/0.25)] sm:p-9">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

function SectionHeading({
  eyebrow,
  title,
  text,
  dark,
  className,
}: {
  eyebrow: string
  title: string
  text?: string
  dark?: boolean
  className?: string
}) {
  return (
    <FadeIn className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase",
          dark ? "text-[#8b9cff]" : "text-primary"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-[2px]",
            dark ? "bg-[#8b9cff]" : "bg-primary"
          )}
        />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] sm:text-5xl">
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
