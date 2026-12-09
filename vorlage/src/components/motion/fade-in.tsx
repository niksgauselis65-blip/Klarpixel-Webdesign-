"use client"

import { MotionConfig, motion } from "motion/react"

/**
 * Dezentes Einblenden beim Scrollen. Nur für Inhalte unterhalb des ersten
 * Bildschirms verwenden, nie für das größte sichtbare Element (LCP).
 * `reducedMotion="user"`: Bei „Bewegung reduzieren“ im Betriebssystem
 * entfällt die Verschiebung, es bleibt nur ein kurzes Einblenden.
 */
export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
