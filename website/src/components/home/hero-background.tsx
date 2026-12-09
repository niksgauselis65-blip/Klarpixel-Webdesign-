import { GridPattern } from "@/components/magicui/grid-pattern"

const CELL = 56

// Feste Positionen (Spalte, Zeile) und Taktung der aufleuchtenden Pixel.
// Bewusst kein Zufall: identisch auf Server und Client, kein JavaScript nötig.
const PIXELS: Array<
  [col: number, row: number, delay: number, duration: number]
> = [
  [3, 1, 0, 5],
  [9, 2, 1.2, 6],
  [14, 1, 2.4, 5.5],
  [17, 4, 0.6, 6.5],
  [11, 6, 3.1, 5],
  [20, 2, 1.8, 6],
  [6, 7, 4.2, 5.5],
  [15, 8, 2.9, 6],
  [22, 6, 0.3, 5],
  [12, 3, 3.8, 6.5],
  [19, 9, 1.5, 5.5],
  [8, 4, 4.8, 6],
  [24, 3, 2.2, 5],
  [2, 5, 3.4, 6],
]

/**
 * Pixelraster (Magic UI GridPattern) mit einzelnen aufleuchtenden Feldern.
 * Die Felder sind HTML-Elemente mit CSS-Opacity-Animation: Das läuft auf der
 * Grafikkarte, ohne JavaScript und ohne Neuzeichnen des SVG.
 */
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-40 right-[-15%] size-[38rem] rounded-full bg-primary/15 blur-[120px]" />
      <div className="absolute bottom-[-30%] left-[-10%] size-[30rem] rounded-full bg-[#8b9cff]/15 blur-[120px]" />
      <div className="absolute inset-0 [mask-image:radial-gradient(75%_70%_at_65%_35%,white,transparent)]">
        <GridPattern
          width={CELL}
          height={CELL}
          className="fill-transparent stroke-ink/[0.06]"
        />
        {PIXELS.map(([col, row, delay, duration]) => (
          <span
            key={`${col}-${row}`}
            className="kp-blink absolute rounded-[3px] bg-primary"
            style={{
              left: col * CELL,
              top: row * CELL,
              width: CELL - 1,
              height: CELL - 1,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
