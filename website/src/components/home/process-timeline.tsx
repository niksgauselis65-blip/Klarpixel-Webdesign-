"use client"

import { useRef, useState } from "react"
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react"
import * as m from "motion/react-m"

import { cn } from "@/lib/utils"

type Step = { title: string; text: string }

/**
 * Ablauf als Zeitleiste: Die Linie zeichnet sich beim Scrollen,
 * erreichte Schritte leuchten auf. Desktop horizontal, mobil vertikal.
 */
export function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [reached, setReached] = useState(0)

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setReached(Math.min(steps.length, Math.floor(v * steps.length + 0.35)))
  })

  const done = reduceMotion ? steps.length : reached
  const line = reduceMotion ? 1 : progress

  return (
    <ol
      ref={ref}
      className="relative mt-14 grid gap-10 pl-14 md:grid-cols-4 md:gap-8 md:pl-0"
    >
      {/* Linie: mobil vertikal links, ab md horizontal oben */}
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-border md:top-[1.15rem] md:right-[calc(25%-2.625rem)] md:bottom-auto md:left-[1.15rem] md:h-px md:w-auto"
      >
        <m.span
          className="absolute inset-0 origin-top bg-primary md:hidden"
          style={{ scaleY: line }}
        />
        <m.span
          className="absolute inset-0 hidden origin-left bg-primary md:block"
          style={{ scaleX: line }}
        />
      </span>

      {steps.map((step, i) => {
        const isDone = i < done
        return (
          <li key={step.title} className="relative">
            <span
              className={cn(
                "absolute top-0 -left-14 z-10 flex size-9 items-center justify-center rounded-xl border text-sm font-semibold transition-all duration-500 md:relative md:top-auto md:left-auto",
                isDone
                  ? "border-primary bg-primary text-white shadow-[0_10px_30px_-8px_rgb(61_90_254/0.7)]"
                  : "bg-background text-muted-foreground"
              )}
            >
              {i + 1}
            </span>
            <h3
              className={cn(
                "text-lg font-semibold transition-colors duration-500 md:mt-6",
                !isDone && "text-foreground/60"
              )}
            >
              {step.title}
            </h3>
            <p className="mt-2 text-muted-foreground">{step.text}</p>
          </li>
        )
      })}
    </ol>
  )
}
