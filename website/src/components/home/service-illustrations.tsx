"use client"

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
                className="size-8 shrink-0 rounded-lg border border-black/5 dark:border-white/10"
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
        className="absolute inset-x-0 -bottom-20 mx-auto w-44 rounded-[26px] border-[5px] border-ink px-3.5 pt-4 pb-10 dark:border-[#2c3242]"
        style={{ backgroundColor: SAMPLE.paper, color: SAMPLE.ink }}
      >
        <span className="absolute inset-x-0 -top-11 mx-auto flex h-6 w-fit items-center rounded-[5px] bg-foreground px-2 font-mono text-[11px] whitespace-nowrap text-background">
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

/* Ein Google-Treffer der Beispielfirma, beschriftet mit dem, was wir dafür
   einrichten. Gleiche Notizen wie im Hero. */
export function SeoIllustration() {
  return (
    <Stage className="rounded-2xl border bg-muted/60 p-4 sm:p-5">
      <m.div variants={item} className="rounded-xl border bg-background p-4">
        <div className="flex items-center gap-2.5">
          <span
            className="size-6 rounded-full border border-black/5 dark:border-white/10"
            style={{ backgroundColor: SAMPLE.brand }}
          />
          <span className="text-xs leading-tight">
            <span className="block font-medium">Ihre Firma</span>
            <span className="text-muted-foreground">
              ihre-firma.de › badsanierung
            </span>
          </span>
        </div>
        <p className="mt-2.5 text-[15px] leading-snug text-[#1a0dab] dark:text-[#8ab4f8]">
          Badsanierung in Greven | Ihre Firma
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Meisterbetrieb für Bäder aus einer Hand: Beratung vor Ort, fester
          Ansprechpartner, saubere Übergabe.
        </p>
      </m.div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Seitentitel", "Beschreibung", "Strukturierte Daten"].map((t) => (
          <m.span
            key={t}
            variants={item}
            className="flex h-6 items-center rounded-[5px] bg-foreground px-2 font-mono text-[11px] text-background"
          >
            {t}
          </m.span>
        ))}
      </div>
    </Stage>
  )
}

/* Betreuung als kurzer Nachrichtenwechsel: eine Bitte, eine Erledigung. */
export function CareIllustration() {
  return (
    <Stage className="grid min-h-56 flex-1 content-center gap-4 rounded-2xl border bg-muted/60 p-5 sm:p-8">
      <m.p
        variants={item}
        className="max-w-sm justify-self-start rounded-2xl rounded-bl-md border bg-background px-4 py-3 text-[15px] leading-snug"
      >
        <span className="mb-1 block font-mono text-[11px] text-muted-foreground">
          Ihre Firma
        </span>
        Können Sie unsere Öffnungszeiten über Weihnachten anpassen?
      </m.p>
      <m.p
        variants={item}
        className="max-w-sm justify-self-end rounded-2xl rounded-br-md bg-foreground px-4 py-3 text-[15px] leading-snug text-background"
      >
        <span className="mb-1 block font-mono text-[11px] text-background/60">
          Klarpixel
        </span>
        Erledigt, ist online.
      </m.p>
    </Stage>
  )
}
