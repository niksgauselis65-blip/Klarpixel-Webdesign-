import Link from "next/link"
import { ArrowRight, Mail, Phone, Plus } from "lucide-react"

import {
  CareIllustration,
  DesignIllustration,
  MobileIllustration,
  SeoIllustration,
} from "@/components/home/service-illustrations"
import { FadeIn } from "@/components/motion/fade-in"
import { services, type Service } from "@/config/services"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

/* Bausteine, die auf mehreren Seiten vorkommen. Server-Komponenten; nur
   FadeIn und die Illustrationen laufen im Browser. */

export function SectionHeading({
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

/** Pinke Nummer: das Signal-Pixel der Marke, für Reihenfolgen. */
export function Num({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-primary font-mono text-xs text-white"
    >
      {n}
    </span>
  )
}

export function ContactLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-3 font-medium", className)}>
      <li>
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="inline-flex items-center gap-2 break-all underline-offset-4 hover:underline"
        >
          <Mail
            className="size-4 shrink-0 text-muted-foreground"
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
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          {siteConfig.contact.phoneDisplay}
        </a>
      </li>
    </ul>
  )
}

/** Knöpfe auf dunklem Grund (Hero, Seitenkopf) */
export function DarkLink({
  href,
  children,
  primary,
}: {
  href: string
  children: React.ReactNode
  primary?: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-12 items-center gap-2 rounded-lg px-6 text-base font-medium transition-colors focus-visible:ring-[3px] focus-visible:ring-white/40 focus-visible:outline-none active:scale-[0.98]",
        primary
          ? "bg-night-foreground text-night hover:bg-white"
          : "border border-white/10 bg-night-raised hover:bg-[#232836]"
      )}
    >
      {children}
      {primary && (
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  )
}

type Crumb = { label: string; href: string }

/**
 * Kopf jeder Unterseite: dunkle Fläche wie der Hero der Startseite, mit
 * Brotkrumen (sichtbar und als strukturierte Daten) und der einzigen h1.
 */
export function PageHero({
  crumbs,
  title,
  lead,
  children,
}: {
  /** Ohne Startseite, die letzte ist die aktuelle Seite */
  crumbs: Crumb[]
  title: string
  lead: string
  children?: React.ReactNode
}) {
  const all = [{ label: "Startseite", href: "/" }, ...crumbs]
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: new URL(c.href, siteConfig.url).toString(),
    })),
  }

  return (
    <section
      data-header-dark
      className="relative -mt-16 overflow-hidden bg-night pt-16 text-night-foreground"
    >
      <JsonLdScript data={breadcrumbJsonLd} />
      {/* Ruhiges Pixelraster als Bezug zur Startseite, ohne Bewegung */}
      <div
        aria-hidden="true"
        className="kp-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(90deg,transparent_35%,black)] opacity-[0.07]"
      />
      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 md:pb-24">
        <nav aria-label="Brotkrumen">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-night-muted">
            {all.map((c, i) => {
              const last = i === all.length - 1
              return (
                <li key={c.href} className="flex items-center gap-2">
                  {last ? (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={c.href}
                        className="underline-offset-4 hover:text-white hover:underline"
                      >
                        {c.label}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>
        <h1 className="mt-8 max-w-3xl text-[2.5rem] leading-[1.06] font-medium tracking-[-0.03em] text-balance hyphens-manual sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-night-muted sm:text-xl">
          {lead}
        </p>
        {children && (
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

/** Abschluss fast jeder Seite: ein klarer nächster Schritt */
export function CtaBand({
  title = "Lassen Sie uns über Ihr Projekt sprechen",
  text = "Erzählen Sie kurz von Ihrem Vorhaben. Das Erstgespräch ist kostenlos, danach erhalten Sie ein verbindliches Angebot.",
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="border-t bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.4fr_1fr] md:items-end md:py-28">
        <SectionHeading title={title} text={text} />
        <FadeIn className="grid gap-8 md:justify-items-end">
          <Link
            href="/kontakt"
            className="group inline-flex h-12 w-fit items-center gap-2 rounded-lg bg-foreground px-6 text-base font-medium text-background transition-colors hover:bg-foreground/85 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98]"
          >
            Projekt anfragen
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <ContactLinks className="md:justify-items-end" />
        </FadeIn>
      </div>
    </section>
  )
}

const illustrations: Record<Service["slug"], React.ReactNode> = {
  webdesign: <DesignIllustration />,
  entwicklung: <MobileIllustration />,
  "seo-grundlagen": <SeoIllustration />,
  betreuung: <CareIllustration />,
}

export function ServiceIllustration({ slug }: { slug: Service["slug"] }) {
  return illustrations[slug]
}

// Breite der Karten im 6er-Raster: breit, schmal / schmal, breit
const spans = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
]

/** Die vier Leistungen als Karten, jede führt zu ihrer Detailseite */
export function ServiceCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3"
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
      {services.map((s, i) => (
        <FadeIn
          key={s.slug}
          as="li"
          delay={(i % 2) * 0.08}
          className={spans[i]}
        >
          {/* Ganze Karte klickbar über den Link im Titel (after-Fläche) */}
          <div className="group relative flex h-full flex-col gap-8 rounded-[20px] border bg-card p-6 transition-colors hover:border-foreground/20 sm:p-7">
            <ServiceIllustration slug={s.slug} />
            <div className="mt-auto">
              <Heading className="text-xl font-medium">
                <Link
                  href={`/leistungen/${s.slug}`}
                  className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-[20px] focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                >
                  {s.title}
                </Link>
              </Heading>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {s.teaser}
              </p>
              <span
                aria-hidden="true"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium"
              >
                Mehr erfahren
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </FadeIn>
      ))}
    </ul>
  )
}

/** Natives <details>: funktioniert ohne JavaScript, die Browsersuche findet
    auch zugeklappte Antworten; `name` lässt immer nur eine Antwort offen. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t">
      {items.map((f) => (
        <details key={f.q} name="faq" className="kp-details group border-b">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-md py-6 text-left text-lg font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus
              aria-hidden="true"
              className="mt-1.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="pr-10 pb-6 leading-relaxed text-muted-foreground">
            {f.a}
          </p>
        </details>
      ))}
    </div>
  )
}

export function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // `<` escapen, damit kein HTML in den JSON-Block eingeschleust werden kann.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
