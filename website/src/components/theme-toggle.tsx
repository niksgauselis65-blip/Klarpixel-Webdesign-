"use client"

import { Moon, Sun } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Wechselt zwischen hellem und dunklem Farbschema und merkt sich die Wahl.
 * Der Anfangszustand kommt aus dem Skript in layout.tsx; die Symbole
 * schalten per CSS (dark:), daher kein eigener Zustand nötig.
 */
export function ThemeToggle({ onDark = false }: { onDark?: boolean }) {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {
      // Ohne Speicher gilt die Wahl nur für diesen Besuch.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Helles oder dunkles Farbschema"
      title="Helles oder dunkles Farbschema"
      className={cn(
        "flex size-9 items-center justify-center rounded-md transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        onDark
          ? "text-night-muted hover:bg-white/10 hover:text-white"
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
    >
      <Moon className="size-[18px] dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-[18px] dark:block" aria-hidden="true" />
    </button>
  )
}
