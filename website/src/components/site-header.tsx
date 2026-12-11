"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"

import { MobileNav } from "@/components/mobile-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const scrolled = useScrolled(8)
  const onDark = useOverDark(pathname === "/")
  const active = useActiveSection(
    pathname === "/" ? siteConfig.nav.map((i) => i.href.split("#")[1]) : []
  )

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        !scrolled
          ? "border-transparent bg-transparent"
          : onDark
            ? "border-white/10 bg-night/80 backdrop-blur-xl"
            : "border-border/70 bg-background/80 shadow-[0_8px_30px_-12px_rgb(18_19_26/0.12)] backdrop-blur-xl supports-backdrop-filter:bg-background/70"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label={`${siteConfig.name} – Startseite`}>
          {/* Helles Logo auf dunklem Grund: über dunklen Abschnitten und im
              dunklen Farbschema (per CSS, ohne auf JavaScript zu warten). */}
          <Image
            src="/logo.svg"
            alt={siteConfig.name}
            width={1487}
            height={344}
            priority
            unoptimized
            className={cn("h-8 w-auto dark:hidden", onDark && "hidden")}
          />
          <Image
            src="/logo-negativ.svg"
            alt={siteConfig.name}
            width={1487}
            height={344}
            priority
            unoptimized
            className={cn("hidden h-8 w-auto dark:block", onDark && "block")}
          />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {siteConfig.nav.map((item) => {
              const id = item.href.split("#")[1]
              const isActive = active === id
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 transition-colors duration-300",
                      onDark
                        ? isActive
                          ? "bg-white/10 text-white"
                          : "text-night-muted hover:text-white"
                        : isActive
                          ? "bg-accent text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle onDark={onDark} />
          <Button
            asChild
            size="sm"
            className={cn(
              "group hidden md:inline-flex",
              onDark && "bg-night-foreground text-night hover:bg-white"
            )}
          >
            <Link href="/#kontakt">
              Projekt anfragen
              <ArrowRight
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Button>
          <MobileNav onDark={onDark} />
        </div>
      </div>
    </header>
  )
}

function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])
  return scrolled
}

/** Liegt der Header gerade über einem dunklen Bereich (data-header-dark)? */
function useOverDark(enabled: boolean) {
  const [overDark, setOverDark] = useState(enabled)
  useEffect(() => {
    const areas = enabled
      ? [...document.querySelectorAll<HTMLElement>("[data-header-dark]")]
      : []
    // Dunkel, solange die Unterkante des Headers (64 px) über einem
    // dunklen Bereich liegt.
    const update = () =>
      setOverDark(
        areas.some((el) => {
          const r = el.getBoundingClientRect()
          return r.top < 64 && r.bottom > 64
        })
      )
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [enabled])
  return overDark
}

/** Welcher Abschnitt ist gerade in der Bildschirmmitte? */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(",")

  useEffect(() => {
    const sections = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (entry.isIntersecting) setActive(id)
          else setActive((current) => (current === id ? null : current))
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [key])

  return key ? active : null
}
