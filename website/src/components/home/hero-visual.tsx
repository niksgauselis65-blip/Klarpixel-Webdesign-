"use client"

import { Gauge, Search } from "lucide-react"
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import * as m from "motion/react-m"

import { FokusRaster } from "@/components/fokus-raster"
import { lighthouse } from "@/config/lighthouse"
import { cn } from "@/lib/utils"

/**
 * Fokus-Raster, das sich in 3D der Maus zuneigt, mit schwebenden
 * Lighthouse-Werten dieser Website.
 */
export function HeroVisual() {
  const reduceMotion = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spring = { stiffness: 120, damping: 14, mass: 0.6 }
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), spring)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), spring)

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function onPointerLeave() {
    px.set(0)
    py.set(0)
  }

  return (
    <div
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative mx-auto w-full max-w-[22rem] py-6 [perspective:1100px] sm:max-w-sm"
    >
      <m.div
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="mx-auto w-56 sm:w-72"
      >
        <FokusRaster depth />
      </m.div>

      <ScoreBadge
        icon={Gauge}
        label="Performance"
        value={lighthouse.mobile.performance}
        className="top-0 right-0 sm:-right-6"
      />
      <ScoreBadge
        icon={Search}
        label="SEO"
        value={lighthouse.mobile.seo}
        className="bottom-0 left-0 sm:-left-6"
        delay={1.5}
      />
    </div>
  )
}

function ScoreBadge({
  icon: Icon,
  label,
  value,
  className,
  delay = 0,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: number
  className?: string
  delay?: number
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay: 0.9 + delay * 0.3 }}
      className={cn("absolute", className)}
    >
      <div
        className="kp-float flex items-center gap-3 rounded-2xl border bg-background/90 py-2.5 pr-4 pl-2.5 shadow-xl shadow-ink/10 backdrop-blur-md"
        style={{ animationDelay: `${delay}s` }}
      >
        <span className="relative flex size-11 items-center justify-center rounded-full bg-[#e9fbf1] text-sm font-semibold text-[#0a7c42]">
          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
            <circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              pathLength={100}
              strokeDasharray={`${value} 100`}
              strokeLinecap="round"
            />
          </svg>
          {value}
        </span>
        <span className="leading-tight">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Icon className="size-3" />
            Lighthouse
          </span>
          <span className="text-sm font-semibold">{label}</span>
        </span>
      </div>
    </m.div>
  )
}
