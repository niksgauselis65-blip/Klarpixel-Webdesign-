"use client"

import { Check } from "lucide-react"
import { type Variants } from "motion/react"
import * as m from "motion/react-m"

import { SAMPLE, SAMPLE_COLORS } from "@/components/home/sample-brand"

// Kleine, dekorative Illustrationen für die Leistungs-Karten.
// Sie spielen einmal ab, sobald sie sichtbar werden.

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] },
  },
}

function Stage({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <m.div
      aria-hidden="true"
      data-fade=""
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={className}
    >
      {children}
    </m.div>
  )
}

/* Gestaltungsblatt der Beispielfirma: Schrift, Hauptbutton und Farben, aus
   denen ihre Website im Hero gebaut ist. */
export function DesignIllustration() {
  return (
    <Stage className="@container rounded-2xl border bg-muted/60 p-4 sm:p-5 lg:h-56">
      {/* Zweispaltig, sobald die Karte breit genug ist */}
      <div className="grid h-full gap-4 @md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <m.div
          variants={item}
          className="flex flex-col rounded-xl border p-5"
          style={{
            backgroundColor: SAMPLE.paper,
            color: SAMPLE.ink,
            borderColor: SAMPLE.line,
          }}
        >
          <span
            className="font-mono text-[11px]"
            style={{ color: SAMPLE.muted }}
          >
            Überschrift
          </span>
          <p className="mt-1.5 text-[1.75rem] leading-[1.1] font-medium tracking-[-0.03em]">
            Ihr neues Bad
          </p>
          <span
            className="mt-5 flex h-9 w-fit items-center rounded-lg px-4 text-sm font-medium text-white @md:mt-auto"
            style={{ backgroundColor: SAMPLE.brand }}
          >
            Beratung anfragen
          </span>
        </m.div>
        <ul className="grid grid-cols-2 gap-3 @md:grid-cols-1 @md:content-between">
          {SAMPLE_COLORS.map((c) => (
            <m.li
              key={c.hex}
              variants={item}
              className="flex items-center gap-3"
            >
              <span
                className="size-8 shrink-0 rounded-lg border border-black/5"
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-xs leading-snug">
                <span className="block font-medium">{c.name}</span>
                <span className="font-mono text-muted-foreground">
                  {c.hex.toUpperCase()}
                </span>
              </span>
            </m.li>
          ))}
        </ul>
      </div>
    </Stage>
  )
}

/* Die Beispielseite aus dem Hero, so wie sie auf dem Handy aussieht. Das
   Handy ragt vom unteren Rand ins Bild, wie das Browserfenster im Hero.
   Die Fläche wächst mit der Karte, damit der Text unten bündig bleibt. */
export function MobileIllustration() {
  return (
    <Stage className="relative min-h-56 flex-1 overflow-hidden rounded-2xl border bg-muted/60">
      <m.div
        variants={item}
        className="absolute inset-x-0 -bottom-20 mx-auto w-44 rounded-[26px] border-[5px] border-ink px-3.5 pt-4 pb-10"
        style={{ backgroundColor: SAMPLE.paper, color: SAMPLE.ink }}
      >
        <span className="absolute inset-x-0 -top-11 mx-auto flex h-6 w-fit items-center rounded-[5px] bg-ink px-2 font-mono text-[11px] whitespace-nowrap text-white">
          Mobil zuerst gebaut
        </span>
        <div className="flex items-center justify-between text-[11px] font-medium">
          <span className="flex items-center gap-1.5">
            <span
              className="size-3.5 rounded-[4px]"
              style={{ backgroundColor: SAMPLE.brand }}
            />
            Ihre Firma
          </span>
          <span className="grid gap-[3px]">
            <span className="h-px w-3.5 bg-current" />
            <span className="h-px w-3.5 bg-current" />
          </span>
        </div>
        <p className="mt-5 text-[15px] leading-[1.15] font-medium tracking-[-0.02em]">
          Ihr neues Bad, geplant und gebaut aus einer Hand
        </p>
        <span
          className="mt-4 flex h-8 items-center justify-center rounded-md text-[11px] font-medium text-white"
          style={{ backgroundColor: SAMPLE.brand }}
        >
          Beratung anfragen
        </span>
        <span
          className="mt-2 flex h-8 items-center justify-center rounded-md border text-[11px] font-medium"
          style={{ borderColor: SAMPLE.line }}
        >
          Anrufen
        </span>
      </m.div>
    </Stage>
  )
}

export function SeoIllustration() {
  return (
    <Stage className="grid gap-3">
      <m.div
        variants={item}
        className="rounded-2xl border bg-background p-4 shadow-sm"
      >
        <div className="flex items-center gap-2">
          <span className="grid size-6 grid-cols-2 gap-0.5 rounded-full bg-muted p-1">
            <span className="rounded-[2px] bg-ink/30" />
            <span className="rounded-[2px] bg-ink/60" />
            <span className="rounded-[2px] bg-ink/60" />
            <span className="rounded-[2px] bg-primary" />
          </span>
          <span className="text-xs leading-tight">
            <span className="block font-medium">Ihre Firma</span>
            <span className="text-muted-foreground">ihre-firma.de</span>
          </span>
        </div>
        <p className="mt-2 text-[15px] font-medium text-[#1a0dab]">
          Ihre Leistung in Ihrer Stadt | Ihre Firma
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Klare Beschreibung, die zum Klicken einlädt …
        </p>
      </m.div>
      <div className="flex flex-wrap gap-2">
        {["Sitemap", "Strukturierte Daten", "Meta-Tags"].map((t) => (
          <m.span
            key={t}
            variants={item}
            className="inline-flex items-center gap-1 rounded-full bg-[#e9fbf1] px-2.5 py-1 text-xs font-medium text-[#0a7c42]"
          >
            <Check className="size-3" />
            {t}
          </m.span>
        ))}
      </div>
    </Stage>
  )
}

export function CareIllustration() {
  const tasks = [
    "Inhalte aktualisiert",
    "Updates eingespielt",
    "Neue Seite online",
  ]
  return (
    <Stage className="grid gap-2.5">
      {tasks.map((t) => (
        <m.div
          key={t}
          variants={item}
          className="flex items-center gap-3 rounded-xl border bg-background px-4 py-3 text-sm shadow-sm"
        >
          <m.span
            variants={{
              hidden: { scale: 0 },
              show: {
                scale: 1,
                transition: { type: "spring", stiffness: 500, damping: 20 },
              },
            }}
            className="flex size-5 items-center justify-center rounded-full bg-primary text-white"
          >
            <Check className="size-3" strokeWidth={3} />
          </m.span>
          {t}
        </m.div>
      ))}
    </Stage>
  )
}
