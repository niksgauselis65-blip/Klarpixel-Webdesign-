import { ArrowRight, Check, Lock } from "lucide-react"

import { cn } from "@/lib/utils"

/* Beispiel-Website eines Handwerksbetriebs im Browserfenster: das, was wir
   liefern. Eigene Farben zeigen, dass jede Kundenseite ihr eigenes Design
   bekommt. Die Nummern verweisen auf „Aus Unschärfe wird Klarheit“ darunter,
   wo dieselben Punkte als Text stehen. Daher hier für Screenreader
   ausgeblendet. */

const SITE = {
  brand: "#2f5d50",
  paper: "#f6f4ef",
  ink: "#1d2420",
  muted: "#5b625d",
  line: "rgb(29 36 32 / 0.1)",
}

const fields: [string, string][] = [
  ["Name", "Familie Becker"],
  ["Anliegen", "Badsanierung, ca. 8 m²"],
  ["Rückruf", "Donnerstag, vormittags"],
]

export function SampleSite({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "overflow-hidden rounded-[20px] border border-white/10 bg-night-raised p-1.5 shadow-[0_24px_48px_-28px_rgb(18_19_26/0.35)]",
        className
      )}
    >
      {/* Browserleiste */}
      <div className="flex h-10 items-center gap-2 px-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="mx-auto flex h-7 w-64 items-center justify-center gap-1.5 rounded-md bg-white/[0.06] text-xs text-night-muted">
          <Lock className="size-3" strokeWidth={1.5} />
          ihre-firma.de
        </span>
        <span className="w-[3.25rem]" />
      </div>

      {/* Die Beispielseite */}
      <div
        className="overflow-hidden rounded-[14px]"
        style={{ backgroundColor: SITE.paper, color: SITE.ink }}
      >
        <div
          className="flex h-16 items-center justify-between border-b px-8 text-sm"
          style={{ borderColor: SITE.line }}
        >
          <span className="flex items-center gap-2.5 font-medium">
            <span
              className="size-6 rounded-[7px]"
              style={{ backgroundColor: SITE.brand }}
            />
            Ihre Firma
          </span>
          <span
            className="flex items-center gap-8"
            style={{ color: SITE.muted }}
          >
            <span>Leistungen</span>
            <span>Über uns</span>
            <span>Referenzen</span>
            <span
              className="flex h-9 items-center rounded-lg px-4 font-medium text-white"
              style={{ backgroundColor: SITE.brand }}
            >
              Anfrage senden
            </span>
          </span>
        </div>

        <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-12 px-8 pt-12 pb-14">
          <div className="relative">
            <Mark n={1} className="top-2.5 -left-7" />
            <p className="text-[2.5rem] leading-[1.08] font-medium tracking-[-0.03em]">
              Ihr neues Bad, geplant und gebaut aus einer Hand
            </p>
            <p
              className="mt-5 max-w-md text-base leading-7"
              style={{ color: SITE.muted }}
            >
              Meisterbetrieb in Greven. Beratung vor Ort, ein fester
              Ansprechpartner und eine saubere Übergabe.
            </p>
            <div className="mt-8 flex gap-3 text-sm font-medium">
              <span
                className="relative flex h-11 items-center gap-2 rounded-lg px-5 text-white"
                style={{ backgroundColor: SITE.brand }}
              >
                Beratung anfragen
                <ArrowRight className="size-4" strokeWidth={1.5} />
                <Mark n={2} className="-top-3 -right-3" />
              </span>
              <span
                className="relative flex h-11 items-center rounded-lg border px-5"
                style={{ borderColor: SITE.line }}
              >
                Anrufen
                <Mark n={4} className="-top-3 -right-3" />
              </span>
            </div>
          </div>

          {/* Anfrage, die gerade abgeschickt wird */}
          <div
            className="relative rounded-2xl border bg-white p-6"
            style={{ borderColor: SITE.line }}
          >
            <Mark n={3} className="-top-3 -left-3" />
            <p className="text-sm font-medium">Anfrage</p>
            <dl className="mt-4 grid gap-3 text-sm">
              {fields.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-1 rounded-lg border px-3 py-2"
                  style={{ borderColor: SITE.line }}
                >
                  <dt className="text-xs" style={{ color: SITE.muted }}>
                    {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div
              className="mt-4 flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium text-white"
              style={{ backgroundColor: SITE.brand }}
            >
              <Check className="size-4" strokeWidth={1.5} />
              Gesendet
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Nummer im Fenster, verweist auf denselben Punkt im Text darunter. */
function Mark({ n, className }: { n: number; className?: string }) {
  return (
    <span
      className={cn(
        "absolute z-10 flex size-6 items-center justify-center rounded-[6px] bg-primary font-mono text-xs text-white ring-4 ring-[#f6f4ef]",
        className
      )}
    >
      {n}
    </span>
  )
}
