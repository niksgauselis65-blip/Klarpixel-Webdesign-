"use client"

import { useScroll, useSpring } from "motion/react"
import * as m from "motion/react-m"

/** Dünner Fortschrittsbalken oben: zeigt, wie weit die Seite gelesen ist. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  })

  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-primary"
      style={{ scaleX }}
    />
  )
}
