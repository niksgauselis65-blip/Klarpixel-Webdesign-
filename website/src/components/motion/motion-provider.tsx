"use client"

import { LazyMotion, MotionConfig, domAnimation } from "motion/react"

/**
 * Lädt von Motion nur Animationen und Gesten (`domAnimation`), nicht die
 * schwere Layout-/Drag-Engine. Komponenten nutzen deshalb `m.*` aus
 * "motion/react-m" statt `motion.*` (`strict` meldet Verstöße).
 * `reducedMotion="user"`: Bewegungen entfallen bei „Bewegung reduzieren“.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
