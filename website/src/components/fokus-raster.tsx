import { cn } from "@/lib/utils"

// Helligkeit pro Pixel: von unscharf (oben links) zu klar (unten rechts).
const STEPS = [0.12, 0.22, 0.38, 0.22, 0.45, 0.7, 0.38, 0.7, 1]

/**
 * Die Klarpixel-Bildmarke als große, animierte Grafik.
 * Pixel werden per CSS nacheinander scharf; `depth` staffelt sie in 3D
 * (für den Kipp-Effekt im Hero). Bei „Bewegung reduzieren“ statisch.
 */
export function FokusRaster({
  className,
  depth = false,
}: {
  className?: string
  depth?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("grid grid-cols-3 gap-[6.4%]", className)}
      style={depth ? { transformStyle: "preserve-3d" } : undefined}
    >
      {STEPS.map((opacity, i) => {
        const isAccent = i === STEPS.length - 1
        const row = Math.floor(i / 3)
        const col = i % 3
        return (
          <span
            key={i}
            className={cn(
              "kp-pixel aspect-square rounded-[22%]",
              isAccent
                ? "bg-primary shadow-[0_30px_60px_-12px_rgb(61_90_254/0.55)]"
                : "bg-ink"
            )}
            style={{
              opacity: isAccent ? 1 : opacity,
              animationDelay: `${150 + i * 90}ms`,
              transform: depth
                ? `translateZ(${isAccent ? 70 : (row + col) * 12}px)`
                : undefined,
            }}
          />
        )
      })}
    </div>
  )
}
