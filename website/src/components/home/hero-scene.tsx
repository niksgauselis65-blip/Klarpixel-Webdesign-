import szeneGross from "@/assets/hero-szene-1440.png"
import szeneKlein from "@/assets/hero-szene-840.png"
import { cn } from "@/lib/utils"

/* Das Motiv des Heros: ein Ladengeschäft mit Treppengiebel am Abend, aus
   Pixeln gezeichnet (scripts/hero-szene.mjs). Notizen zeigen, was die
   Website für den Betrieb tut. Positionen in Prozent der Bildfläche. */

type Pin = {
  text: string
  /** Anker der Notiz (wo die Linie ansetzt) */
  at: [number, number]
  /** Punkt im Bild, auf den die Linie zeigt */
  to: [number, number]
  /** Notiz liegt links oder rechts vom Anker */
  side: "left" | "right"
  tilt: number
  desktopOnly?: boolean
}

const pins: Pin[] = [
  {
    text: "Bei Google gefunden",
    at: [54, 8],
    to: [60.5, 4.6],
    side: "left",
    tilt: -1.5,
  },
  {
    text: "Anruf vom Handy",
    at: [76, 41],
    to: [66, 50],
    side: "right",
    tilt: 1,
    desktopOnly: true,
  },
  {
    text: "Neue Anfrage",
    at: [44, 66],
    to: [50.5, 76],
    side: "left",
    tilt: -1,
  },
]

export function HeroScene({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none select-none", className)}>
      <div className="relative">
        {/* Bewusst kein next/image: Der Optimierer würde das Pixelraster
            auf Zwischengrößen umrechnen, dann verschwimmen die Kanten und die
            Datei wird größer. Beide Größen sind passend gezeichnet. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={szeneKlein.src}
          srcSet={`${szeneKlein.src} ${szeneKlein.width}w, ${szeneGross.src} ${szeneGross.width}w`}
          sizes="(min-width: 1024px) 44rem, 100vw"
          width={szeneKlein.width}
          height={szeneKlein.height}
          alt="Ein beleuchtetes Ladengeschäft mit Treppengiebel am Abend, aus Pixeln gezeichnet"
          fetchPriority="high"
          decoding="async"
          className="h-auto w-full"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
        >
          {pins.map((p) => (
            <line
              key={p.text}
              x1={p.at[0]}
              y1={p.at[1]}
              x2={p.to[0]}
              y2={p.to[1]}
              stroke="var(--night-foreground)"
              strokeOpacity="0.55"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className={cn("kp-appear", p.desktopOnly && "max-md:hidden")}
            />
          ))}
        </svg>
        {pins.map((p, i) => (
          <div
            key={p.text}
            aria-hidden="true"
            className={cn(
              "kp-arrive absolute inset-0",
              p.desktopOnly && "max-md:hidden"
            )}
            style={{ animationDelay: `${0.5 + i * 0.06}s` }}
          >
            <span
              className="absolute size-[7px] -translate-1/2 rounded-[2px] bg-primary ring-2 ring-night"
              style={{ left: `${p.to[0]}%`, top: `${p.to[1]}%` }}
            />
            <span
              className={cn(
                "absolute flex h-7 -translate-y-1/2 items-center rounded-[5px] bg-night-foreground px-2.5 font-mono text-xs whitespace-nowrap text-night",
                p.side === "left" && "-translate-x-full"
              )}
              style={{
                left: `${p.at[0]}%`,
                top: `${p.at[1]}%`,
                rotate: `${p.tilt}deg`,
              }}
            >
              {p.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
