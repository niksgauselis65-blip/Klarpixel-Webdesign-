"use client"

import { useEffect, useRef } from "react"

/* Hintergrund des Heros: ein feines Pixelraster. Eine langsame Welle
   schaltet einzelne Pixel blau ein, als würde die Seite gerade aufgebaut;
   unter dem Mauszeiger wird das Raster scharf (Markenidee: aus Unschärfe
   wird Klarheit). Nur CSS-Animationen auf transform/opacity, kein Canvas.
   Positionen sind fest erzeugt, damit Server- und Browser-HTML gleich sind. */

const CELL = 24
const COLS = 80 // reicht bis 1920 px
const ROWS = 36

function prng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

type Pixel = {
  col: number
  row: number
  delay: number
  white: boolean
  /** auf kleinen Bildschirmen weglassen */
  wide: boolean
}

function buildPixels(): Pixel[] {
  const rnd = prng(31415)
  const pixels: Pixel[] = []
  const taken = new Set<string>()
  while (pixels.length < 140) {
    const col = Math.floor(rnd() * COLS)
    const row = 3 + Math.floor(rnd() * (ROWS - 3)) // nicht hinter dem Header
    const key = `${col}:${row}`
    if (taken.has(key)) continue
    taken.add(key)
    pixels.push({
      col,
      row,
      // Diagonale Welle von links oben nach rechts unten, leicht gestreut
      delay: (col + row) * 0.09 + rnd() * 1.2,
      white: rnd() > 0.8,
      wide: col > 15 || rnd() > 0.5,
    })
  }
  return pixels
}

const PIXELS = buildPixels()

export function PixelField() {
  const root = useRef<HTMLDivElement>(null)
  const spot = useRef<HTMLDivElement>(null)

  // Außerhalb des Bildes anhalten (spart Akku)
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) =>
      el.toggleAttribute("data-paused", !e.isIntersecting)
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Schärfe unter dem Mauszeiger, nur mit Maus und ohne reduzierte Bewegung
  useEffect(() => {
    const el = spot.current
    const host = root.current?.parentElement
    if (!el || !host) return
    if (
      !matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
      ).matches
    )
      return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = el.getBoundingClientRect()
        el.style.setProperty("--x", `${e.clientX - r.left}px`)
        el.style.setProperty("--y", `${e.clientY - r.top}px`)
        el.style.opacity = "1"
      })
    }
    const onLeave = () => (el.style.opacity = "0")
    host.addEventListener("pointermove", onMove)
    host.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="kp-pixel-field pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Grundraster: unscharf und leise */}
      <div className="kp-grid absolute inset-0 opacity-[0.07]" />

      {/* Welle aus Pixeln, links hinter dem Text zurückgenommen */}
      <div className="kp-wave absolute inset-0">
        {PIXELS.map((p, i) => (
          <span
            key={i}
            className={
              "kp-pixel absolute size-1.5 " +
              (p.white ? "bg-white" : "bg-primary") +
              (p.wide ? "" : " max-sm:hidden")
            }
            style={{
              left: p.col * CELL + 9,
              top: p.row * CELL + 9,
              animationDelay: `${p.delay.toFixed(2)}s`,
            }}
          />
        ))}
      </div>

      {/* Unter dem Mauszeiger: scharfe, helle Pixel */}
      <div
        ref={spot}
        className="kp-grid-sharp absolute inset-0 opacity-0 transition-opacity duration-500"
      />
    </div>
  )
}
