"use client"

import { Moon, Sun } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Wechselt zwischen hellem und dunklem Farbschema und merkt sich die Wahl.
 * Der Anfangszustand kommt aus dem Skript in layout.tsx; die Symbole
 * schalten per CSS (dark:), daher kein eigener Zustand nötig.
 *
 * Beim Wechsel breitet sich das neue Schema als Kreis vom Schalter aus
 * (View Transitions). Ohne Browser-Unterstützung oder bei „Bewegung
 * reduzieren“ wechselt es sofort.
 */
export function ThemeToggle({ onDark = false }: { onDark?: boolean }) {
  function apply() {
    // Während des Wechsels alle CSS-Übergänge aus, sonst blenden Flächen
    // einzeln und zeitversetzt um (wirkt fehlerhaft). Nur Sonne/Mond drehen.
    const root = document.documentElement
    root.classList.add("kp-theme-switching")
    const dark = root.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {
      // Ohne Speicher gilt die Wahl nur für diesen Besuch.
    }
    // Erst nach dem nächsten Bild wieder freigeben, wenn die Farben stehen
    requestAnimationFrame(() =>
      requestAnimationFrame(() => root.classList.remove("kp-theme-switching"))
    )
  }

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!document.startViewTransition || reduce) {
      apply()
      return
    }

    // Mittelpunkt des Schalters, Radius bis zur entferntesten Ecke
    const box = event.currentTarget.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const r = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    )

    const transition = document.startViewTransition(apply)
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${r}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 550,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
      .catch(() => {})
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Helles oder dunkles Farbschema"
      title="Helles oder dunkles Farbschema"
      className={cn(
        "relative flex size-9 items-center justify-center rounded-md transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        onDark
          ? "text-night-muted hover:bg-white/10 hover:text-white"
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
    >
      {/* Mond und Sonne drehen sich beim Wechsel ineinander */}
      <Moon
        aria-hidden="true"
        className="kp-theme-icon absolute size-[18px] dark:scale-0 dark:-rotate-90 dark:opacity-0"
      />
      <Sun
        aria-hidden="true"
        className="kp-theme-icon absolute size-[18px] scale-0 rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </button>
  )
}
