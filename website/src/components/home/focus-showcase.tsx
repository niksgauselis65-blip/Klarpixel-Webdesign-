"use client"

import { useRef } from "react"
import {
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import * as m from "motion/react-m"

/**
 * Ein Website-Mockup, das beim Scrollen von schräg und unscharf
 * zu gerade und gestochen scharf wird: die Markenidee von Klarpixel.
 */
export function FocusShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 55%"],
  })

  const rotateX = useTransform(scrollYProgress, [0, 1], [32, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  // 0 = unscharf, 1 = klar (Werte werden automatisch begrenzt)
  const focus = useTransform(scrollYProgress, [0.1, 0.9], [0, 1])
  const blur = useTransform(focus, [0, 1], [14, 0])
  const filter = useMotionTemplate`blur(${blur}px)`
  const sharpness = useTransform(focus, (v) => Math.round(v * 100))

  return (
    <div ref={ref} className="[perspective:1400px]">
      <m.div
        style={
          reduceMotion
            ? undefined
            : { rotateX, scale, filter, transformOrigin: "50% 0%" }
        }
        className="relative mx-auto max-w-5xl rounded-2xl border bg-background p-2 shadow-[0_50px_100px_-30px_rgb(18_19_26/0.35)] sm:rounded-3xl sm:p-3"
      >
        <BrowserMockup />
      </m.div>

      <div
        aria-hidden="true"
        className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border bg-background px-4 py-2 text-sm shadow-sm"
      >
        <span className="text-muted-foreground">Schärfe</span>
        <span className="h-1.5 w-28 overflow-hidden rounded-full bg-muted sm:w-40">
          <m.span
            className="block h-full origin-left rounded-full bg-primary"
            style={{ scaleX: reduceMotion ? 1 : focus }}
          />
        </span>
        <span className="w-12 text-right font-semibold whitespace-nowrap tabular-nums">
          {reduceMotion ? "100" : <m.span>{sharpness}</m.span>} %
        </span>
      </div>
    </div>
  )
}

/** Abstrakte Beispiel-Website (kein echtes Kundenprojekt). */
function BrowserMockup() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border bg-white sm:rounded-2xl"
    >
      <div className="flex items-center gap-2 border-b bg-muted/60 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex h-6 flex-1 items-center rounded-md bg-background px-3 text-[11px] text-muted-foreground sm:max-w-xs">
          ihre-website.de
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-md bg-ink" />
            <span className="h-2.5 w-20 rounded-full bg-ink/80" />
          </div>
          <div className="hidden gap-5 sm:flex">
            {[14, 18, 12, 16].map((w, i) => (
              <span
                key={i}
                className="h-2 rounded-full bg-ink/20"
                style={{ width: `${w * 4}px` }}
              />
            ))}
          </div>
          <span className="h-7 w-20 rounded-full bg-primary sm:w-28" />
        </div>

        <div className="grid items-center gap-6 sm:grid-cols-[1.1fr_1fr] sm:gap-10">
          <div className="grid gap-3">
            <span className="h-2 w-24 rounded-full bg-primary/60" />
            <span className="h-5 w-full rounded-lg bg-ink sm:h-7" />
            <span className="h-5 w-4/5 rounded-lg bg-ink sm:h-7" />
            <span className="mt-2 h-2 w-full rounded-full bg-ink/15" />
            <span className="h-2 w-11/12 rounded-full bg-ink/15" />
            <span className="h-2 w-3/4 rounded-full bg-ink/15" />
            <div className="mt-3 flex gap-3">
              <span className="h-9 w-28 rounded-lg bg-primary" />
              <span className="h-9 w-24 rounded-lg border-2 border-ink/15" />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[linear-gradient(135deg,#3d5afe,#8b9cff_55%,#e8ebff)]">
            <div className="absolute inset-x-6 bottom-6 grid grid-cols-3 gap-2">
              {[0.35, 0.55, 1].map((o, i) => (
                <span
                  key={i}
                  className="aspect-square rounded-lg bg-white"
                  style={{ opacity: o }}
                />
              ))}
            </div>
            <span className="absolute top-6 left-6 h-3 w-24 rounded-full bg-white/80" />
          </div>
        </div>

        <div className="hidden grid-cols-3 gap-4 sm:grid">
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid gap-2.5 rounded-xl border p-4">
              <span className="size-8 rounded-lg bg-accent" />
              <span className="h-2.5 w-2/3 rounded-full bg-ink/70" />
              <span className="h-2 w-full rounded-full bg-ink/15" />
              <span className="h-2 w-4/5 rounded-full bg-ink/15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
