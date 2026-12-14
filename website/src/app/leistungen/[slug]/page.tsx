import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/motion/fade-in"
import {
  CtaBand,
  DarkLink,
  JsonLdScript,
  Num,
  PageHero,
  SectionHeading,
  ServiceIllustration,
} from "@/components/sections"
import { getService, services } from "@/config/services"
import { siteConfig } from "@/config/site"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/leistungen/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return {
    title: service.metaTitle,
    description: service.description,
    alternates: { canonical: `/leistungen/${service.slug}` },
  }
}

export default async function ServicePage({
  params,
}: PageProps<"/leistungen/[slug]">) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const others = services.filter((s) => s.slug !== service.slug)
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    areaServed: "Münsterland",
    provider: {
      "@type": siteConfig.businessType,
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }

  return (
    <>
      <JsonLdScript data={serviceJsonLd} />
      <PageHero
        crumbs={[
          { label: "Leistungen", href: "/leistungen" },
          { label: service.title, href: `/leistungen/${service.slug}` },
        ]}
        title={service.heading}
        lead={service.lead}
      >
        <DarkLink href="/kontakt" primary>
          Projekt anfragen
        </DarkLink>
        <DarkLink href="/ablauf">So läuft es ab</DarkLink>
      </PageHero>

      {/* ---------- Was dazugehört ---------- */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Was dazugehört" />
          <FadeIn className="mt-10 flex flex-col rounded-[20px] border bg-card p-6 sm:p-7">
            <ServiceIllustration slug={service.slug} />
          </FadeIn>
        </div>
        <ol className="border-t">
          {service.includes.map((item, i) => (
            <FadeIn
              key={item.title}
              as="li"
              className="grid grid-cols-[auto_1fr] gap-x-5 border-b py-8"
            >
              <Num n={i + 1} />
              <div>
                <h3 className="text-lg leading-6 font-medium">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </FadeIn>
          ))}
          {service.note && (
            <FadeIn as="li" className="mt-8 rounded-[20px] bg-muted p-6 sm:p-7">
              <h3 className="font-medium">{service.note.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {service.note.text}
              </p>
            </FadeIn>
          )}
        </ol>
      </section>

      {/* ---------- Weitere Leistungen ---------- */}
      <section className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <SectionHeading
            title="Weitere Leistungen"
            text="Alles aus einer Hand, von der Gestaltung bis zur Pflege nach dem Start."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((s) => (
              <FadeIn key={s.slug} as="li">
                <Link
                  href={`/leistungen/${s.slug}`}
                  className="group flex h-full flex-col rounded-[20px] border bg-card p-6 transition-colors outline-none hover:border-foreground/20 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <span className="text-lg font-medium">{s.title}</span>
                  <span className="mt-2 leading-relaxed text-muted-foreground">
                    {s.teaser}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium">
                    Mehr erfahren
                    <ArrowRight
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
