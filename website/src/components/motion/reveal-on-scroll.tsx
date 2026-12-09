"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

/**
 * Ein gemeinsamer IntersectionObserver für alle `[data-fade]`-Elemente
 * statt einer Animations-Instanz pro Element: spart JavaScript beim Laden.
 * Läuft nach jedem Seitenwechsel erneut.
 */
export function RevealOnScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const pending = document.querySelectorAll<HTMLElement>(
      "[data-fade]:not([data-visible])"
    )
    if (!("IntersectionObserver" in window)) {
      pending.forEach((el) => el.setAttribute("data-visible", ""))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute("data-visible", "")
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    )
    pending.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}
