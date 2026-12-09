import { cn } from "@/lib/utils"

// Deckkraft pro Pixel wie in der Bildmarke: von unscharf (oben links) zu
// klar (unten rechts), wo das eine blaue Pixel sitzt.
const STEPS = [0.12, 0.22, 0.38, 0.22, 0.45, 0.7, 0.38, 0.7, 1]

/**
 * Die Klarpixel-Bildmarke als große Grafik. Die Pixel werden per CSS
 * nacheinander scharf; bei „Bewegung reduzieren“ stehen sie sofort.
 */
export function FokusRaster({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("grid grid-cols-3 gap-[6.4%]", className)}
    >
      {STEPS.map((opacity, i) => {
        const isAccent = i === STEPS.length - 1
        return (
          <span
            key={i}
            className={cn(
              "kp-pixel aspect-square rounded-[22%]",
              isAccent ? "bg-primary" : "bg-ink"
            )}
            style={{
              opacity: isAccent ? 1 : opacity,
              animationDelay: `${150 + i * 90}ms`,
            }}
          />
        )
      })}
    </div>
  )
}
