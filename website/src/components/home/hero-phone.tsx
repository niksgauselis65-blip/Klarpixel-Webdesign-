import { ChevronRight, Lock, Menu } from "lucide-react"

import { cn } from "@/lib/utils"

/* Beispiel-Website eines Handwerksbetriebs auf dem Smartphone, über die
   gerade eine Anfrage eingeht. Reines Markup ohne JavaScript; die Anfrage
   blendet einmal per CSS ein (.kp-arrive). Eigene Farben der Beispielseite
   zeigen, dass jede Kundenseite ihr eigenes Design bekommt. */

const SITE = {
  brand: "#2f5d50",
  paper: "#f6f4ef",
  ink: "#1d2420",
  muted: "#5b625d",
  line: "rgb(29 36 32 / 0.1)",
}

const services = ["Badsanierung", "Heizung und Wärmepumpe", "Wartung"]

export function HeroPhone({ className }: { className?: string }) {
  return (
    <figure
      className={cn("relative mx-auto w-[17rem]", className)}
      aria-label="Beispiel: die Website eines Handwerksbetriebs auf dem Smartphone, über die gerade eine neue Anfrage eingeht"
      role="img"
    >
      <div
        aria-hidden="true"
        className="rounded-[48px] bg-ink p-3 shadow-[0_1px_2px_rgb(18_19_26/0.08),0_32px_56px_-32px_rgb(18_19_26/0.45)]"
      >
        <div
          className="h-[34rem] overflow-hidden rounded-[36px]"
          style={{ backgroundColor: SITE.paper, color: SITE.ink }}
        >
          {/* Statusleiste */}
          <div className="flex h-10 items-center justify-between px-6 text-xs font-semibold">
            <span>10:24</span>
            <span className="h-5 w-[4.5rem] rounded-full bg-ink" />
            <span className="w-7" />
          </div>
          {/* Adresszeile */}
          <div className="mx-3 flex h-8 items-center justify-center gap-1.5 rounded-[10px] bg-black/[0.05] text-[11px]">
            <Lock className="size-2.5" strokeWidth={2} />
            ihre-firma.de
          </div>

          {/* Kopf der Beispielseite */}
          <div className="mt-2 flex h-12 items-center justify-between px-4">
            <span className="flex items-center gap-2 text-[13px] font-medium">
              <span
                className="size-5 rounded-[6px]"
                style={{ backgroundColor: SITE.brand }}
              />
              Ihre Firma
            </span>
            <Menu className="size-4" strokeWidth={1.5} />
          </div>

          <div className="px-4 pt-5">
            <p className="text-[22px] leading-[1.15] font-medium tracking-[-0.02em]">
              Ihr neues Bad, geplant und gebaut aus einer Hand
            </p>
            <p
              className="mt-3 text-[13px] leading-5"
              style={{ color: SITE.muted }}
            >
              Beratung vor Ort, fester Ansprechpartner, sauber übergeben.
            </p>
            <div className="mt-4 flex gap-2">
              <span
                className="flex h-9 items-center rounded-lg px-3.5 text-[13px] font-medium text-white"
                style={{ backgroundColor: SITE.brand }}
              >
                Anfrage senden
              </span>
              <span
                className="flex h-9 items-center rounded-lg border px-3.5 text-[13px] font-medium"
                style={{ borderColor: SITE.line }}
              >
                Anrufen
              </span>
            </div>

            <ul
              className="mt-5 divide-y rounded-xl border bg-white"
              style={{ borderColor: SITE.line }}
            >
              {services.map((s) => (
                <li
                  key={s}
                  className="flex h-10 items-center justify-between px-3 text-[13px]"
                  style={{ borderColor: SITE.line }}
                >
                  {s}
                  <ChevronRight
                    className="size-3.5"
                    strokeWidth={1.5}
                    style={{ color: SITE.muted }}
                  />
                </li>
              ))}
            </ul>

            {/* Karte: Greven an der Ems */}
            <div
              className="mt-3 overflow-hidden rounded-xl border bg-white"
              style={{ borderColor: SITE.line }}
            >
              <svg viewBox="0 0 240 72" className="block w-full">
                <rect width="240" height="72" fill="#e7ebe3" />
                <path
                  d="M-6 58 C 40 50, 62 22, 104 26 S 170 60, 246 40"
                  fill="none"
                  stroke="#b8cbdc"
                  strokeWidth="9"
                />
                <path
                  d="M0 18 H240 M70 0 V72 M150 0 L190 72"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="4"
                />
                <circle cx="150" cy="18" r="7" fill={SITE.brand} />
                <circle cx="150" cy="18" r="2.5" fill="#fff" />
              </svg>
              <p
                className="px-3 py-2 text-[11px]"
                style={{ color: SITE.muted }}
              >
                Greven · Mo bis Fr, 7 bis 17 Uhr
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Die eingehende Anfrage: der Moment, um den es geht */}
      <div
        aria-hidden="true"
        className="kp-arrive absolute top-[60%] -left-8 w-[16.5rem] rounded-2xl border bg-card p-4 shadow-[0_1px_2px_rgb(18_19_26/0.05),0_12px_32px_-12px_rgb(18_19_26/0.2)] sm:-left-16"
      >
        <div className="flex items-center gap-2 text-[13px] font-medium">
          <span className="size-2 rounded-[2px] bg-primary" />
          Neue Anfrage
          <span className="ml-auto text-xs font-normal text-muted-foreground">
            jetzt
          </span>
        </div>
        <p className="mt-1 pl-4 text-xs text-muted-foreground">
          über das Formular auf ihre-firma.de
        </p>
        <p className="mt-3 pl-4 text-[13px] leading-5 text-foreground/80">
          „Guten Tag, wir möchten unser Bad renovieren lassen. Wann passt Ihnen
          ein Termin?“
        </p>
      </div>
    </figure>
  )
}
