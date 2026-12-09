import Image from "next/image"
import Link from "next/link"

import { MobileNav } from "@/components/mobile-nav"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label={`${siteConfig.name} – Startseite`}>
          <Image
            src="/logo.svg"
            alt={siteConfig.name}
            width={1487}
            height={344}
            priority
            unoptimized
            className="h-8 w-auto"
          />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/#kontakt">Projekt anfragen</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
