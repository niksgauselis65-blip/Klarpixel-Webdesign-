"use client"

import { useRef } from "react"

import { cn } from "@/lib/utils"

/** Karte mit Lichtkegel, der dem Mauszeiger folgt (nur CSS-Variablen, kein Re-Render). */
export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--x", `${event.clientX - rect.left}px`)
    el.style.setProperty("--y", `${event.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "group relative h-full overflow-hidden rounded-3xl border bg-card transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_30px_60px_-30px_rgb(61_90_254/0.35)] motion-reduce:hover:translate-y-0",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(61 90 254 / 0.09), transparent 45%)",
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}
