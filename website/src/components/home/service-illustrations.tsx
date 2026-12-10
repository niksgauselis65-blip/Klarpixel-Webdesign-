"use client"

import { Check } from "lucide-react"
import { type Variants } from "motion/react"
import * as m from "motion/react-m"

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

export function DesignIllustration() {
  const swatches = ["#12131a", "#3d5afe", "#8b9cff", "#e8ebff", "#f5f6f8"]
  return (
    <Stage className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border bg-muted/60 p-4 sm:gap-5 sm:p-5">
      <m.div
        variants={item}
        className="flex size-20 items-center justify-center rounded-xl border bg-background text-4xl font-semibold tracking-tight sm:size-24 sm:text-5xl"
      >
        Aa
      </m.div>
      <div className="grid content-center gap-3">
        <div className="grid max-w-52 grid-cols-5 gap-1.5 sm:gap-2">
          {swatches.map((c) => (
            <m.span
              key={c}
              variants={item}
              className="aspect-square w-full rounded-lg border border-black/5"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <m.div variants={item} className="grid gap-1.5">
          <span className="h-2 w-full rounded-full bg-ink/15" />
          <span className="h-2 w-3/4 rounded-full bg-ink/15" />
        </m.div>
        <m.span variants={item} className="h-7 w-24 rounded-lg bg-primary" />
      </div>
    </Stage>
  )
}

export function CodeIllustration() {
  const lines: React.ReactNode[] = [
    <>
      <span className="text-[#c792ea]">const</span>{" "}
      <span className="text-[#82aaff]">website</span> = {"{"}
    </>,
    <>
      {"  "}
      <span className="text-[#addb67]">design</span>:{" "}
      <span className="text-[#c3e88d]">&quot;individuell&quot;</span>,
    </>,
    <>
      {"  "}
      <span className="text-[#addb67]">mobil</span>:{" "}
      <span className="text-[#f78c6c]">true</span>,
    </>,
    <>
      {"  "}
      <span className="text-[#addb67]">seo</span>:{" "}
      <span className="text-[#c3e88d]">&quot;sauber&quot;</span>,
    </>,
    <>
      {"}"}
      <span className="kp-caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#8b9cff]" />
    </>,
  ]
  return (
    <Stage className="overflow-hidden rounded-2xl bg-ink p-5 font-mono text-[12px] leading-6 text-white/85 sm:text-[13px]">
      <div className="mb-3 flex gap-1.5">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
      </div>
      {lines.map((line, i) => (
        <m.div key={i} variants={item} className="whitespace-pre">
          {line}
        </m.div>
      ))}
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
