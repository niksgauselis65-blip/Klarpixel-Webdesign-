"use client"

import { useEffect, useRef } from "react"
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react"
import * as m from "motion/react-m"

type Score = { label: string; value: number }

/** Lighthouse-Ringe, die beim Erscheinen auf den gemessenen Wert hochzählen. */
export function LighthouseScores({ scores }: { scores: Score[] }) {
  const ref = useRef<HTMLUListElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <ul ref={ref} className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {scores.map((s, i) => (
        <li key={s.label} className="flex flex-col items-center gap-3">
          <Ring value={s.value} start={inView} delay={i * 0.12} />
          <span className="text-sm text-white/75">{s.label}</span>
        </li>
      ))}
    </ul>
  )
}

function Ring({
  value,
  start,
  delay,
}: {
  value: number
  start: boolean
  delay: number
}) {
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const pathLength = useTransform(count, [0, 100], [0, 1])

  useEffect(() => {
    if (!start) return
    if (reduceMotion) {
      count.set(value)
      return
    }
    const controls = animate(count, value, {
      duration: 1.6,
      delay,
      ease: [0.2, 0.7, 0.2, 1],
    })
    return () => controls.stop()
  }, [start, reduceMotion, value, delay, count])

  return (
    <div className="relative size-24 sm:size-28">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="rgb(255 255 255 / 0.08)"
          strokeWidth="7"
        />
        <m.circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="#34d399"
          strokeWidth="7"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-white tabular-nums sm:text-3xl">
        <span className="sr-only">{value} von 100 Punkten</span>
        <m.span aria-hidden="true">{rounded}</m.span>
      </span>
    </div>
  )
}
