import type { Metadata } from "next"
import Link from "next/link"
import {
  Accessibility,
  ArrowRight,
  Code2,
  Gauge,
  LifeBuoy,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { FokusRaster } from "@/components/fokus-raster"
import { GridPattern } from "@/components/magicui/grid-pattern"
import { FadeIn } from "@/components/motion/fade-in"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: {
    absolute: "Klarpixel Webdesign – Individuelle Websites für Unternehmen",
  },
  alternates: { canonical: "/" },
}

const services = [
  {
    icon: Palette,
    title: "Webdesign",
    text: "Ein Design, das zu Ihrem Unternehmen passt, statt einer Vorlage von der Stange. Klar aufgebaut, damit Besucher schnell finden, was sie suchen.",
  },
  {
    icon: Code2,
    title: "Entwicklung",
    text: "Moderne, saubere Technik mit Next.js. Ihre Website lädt schnell, läuft stabil und ist ohne Baukasten-Ballast gebaut.",
  },
  {
    icon: Search,
    title: "SEO-Grundlagen",
    text: "Saubere Struktur, passende Seitentitel, strukturierte Daten und Sitemap, damit Google Ihre Website versteht und gut einordnet.",
  },
  {
    icon: LifeBuoy,
    title: "Betreuung",
    text: "Auch nach dem Start bleiben wir ansprechbar: für Änderungen an Inhalten, technische Updates und neue Seiten.",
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

const qualities = [
  {
    icon: Gauge,
    title: "Schnell",
    text: "Jede Website wird mit Google Lighthouse geprüft. Unser Ziel: mindestens 95 von 100 Punkten.",
  },
  {
    icon: Smartphone,
    title: "Mobil zuerst",
    text: "Gestaltet fürs Smartphone, wo die meisten Ihrer Besucher sind, und getestet auf allen Bildschirmgrößen.",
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

// Pixel im Hintergrundraster, die hervorgehoben werden (Spalte, Zeile).
const heroSquares: Array<[number, number]> = [
  [4, 2],
  [5, 3],
  [9, 1],
  [12, 4],
  [14, 2],
  [2, 6],
  [17, 5],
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

      {/* Hero: Text nicht animieren, damit der LCP sofort steht. */}
      <section className="relative overflow-hidden">
        <GridPattern
          width={56}
          height={56}
          squares={heroSquares}
          className="[mask-image:radial-gradient(70%_70%_at_70%_40%,white,transparent)] fill-primary/[0.07] stroke-ink/[0.06]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-4 py-20 sm:px-6 md:grid-cols-[1.4fr_1fr] md:py-32">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground">
              <span className="size-2 rounded-[3px] bg-primary" />
              Webdesign &amp; Entwicklung
            </p>
            <h1 className="mt-6 text-4xl font-semibold sm:text-5xl md:text-6xl">
              Websites, die <span className="text-primary">klar</span> wirken
              und schnell laden.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Klarpixel gestaltet und entwickelt individuelle Websites für
              kleine und mittlere Unternehmen. Ohne Baukasten, mobil optimiert
              und so gebaut, dass Google sie versteht.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#kontakt">
                  Projekt anfragen <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#leistungen">Leistungen ansehen</Link>
              </Button>
            </div>
          </div>
          <FokusRaster className="mx-auto w-48 sm:w-64 md:w-full md:max-w-sm" />
        </div>
      </section>

      <section id="leistungen" className="border-t bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <SectionHeading
            eyebrow="Leistungen"
            title="Alles für Ihre Website aus einer Hand"
            text="Von der ersten Idee bis zur fertigen Website und darüber hinaus."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title}>
                <FadeIn
                  delay={i * 0.06}
                  className="h-full rounded-2xl border bg-card p-7"
                >
                  <IconTile icon={s.icon} />
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.text}</p>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="ablauf"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28"
      >
        <SectionHeading
          eyebrow="Ablauf"
          title="In vier klaren Schritten online"
          text="Sie wissen jederzeit, wo Ihr Projekt steht und was als Nächstes passiert."
        />
        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <FadeIn delay={i * 0.06}>
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span
                    className="h-px flex-1 bg-border max-md:hidden"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <SectionHeading
            eyebrow="Qualität"
            title="Darauf können Sie sich verlassen"
            text="Jede Klarpixel-Website erfüllt dieselben hohen Ansprüche, geprüft vor dem Start."
            dark
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {qualities.map((q) => (
              <li key={q.title} className="bg-ink p-7">
                <q.icon className="size-6 text-[#8b9cff]" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{q.title}</h3>
                <p className="mt-2 text-sm text-white/70">{q.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="faq"
        className="mx-auto max-w-3xl px-4 py-20 sm:px-6 md:py-28"
      >
        <SectionHeading
          eyebrow="FAQ"
          title="Häufige Fragen"
          className="mx-auto text-center"
        />
        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section id="kontakt" className="border-t bg-muted">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.4fr] md:py-28">
          <div>
            <SectionHeading
              eyebrow="Kontakt"
              title="Lassen Sie uns über Ihr Projekt sprechen"
              text="Erzählen Sie kurz von Ihrem Vorhaben. Wir melden uns und vereinbaren ein unverbindliches Erstgespräch."
            />
            <p className="mt-8 text-muted-foreground">
              Lieber direkt?{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-foreground underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          </div>
          <div className="rounded-2xl border bg-card p-6 sm:p-8">
            <ContactForm />
          </div>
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
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "text-sm font-semibold tracking-wider uppercase",
          dark ? "text-[#8b9cff]" : "text-primary"
        )}
      >
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {text && (
        <p
          className={cn(
            "mt-4 text-lg",
            dark ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {text}
        </p>
      )}
    </div>
  )
}

function IconTile({
  icon: Icon,
}: {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
      <Icon className="size-5" aria-hidden="true" />
    </span>
  )
}
