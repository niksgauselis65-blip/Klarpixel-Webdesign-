"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export function MobileNav({ onDark = false }: { onDark?: boolean }) {
  const [open, setOpen] = useState(false)
  const [target, setTarget] = useState<string | null>(null)
  const router = useRouter()
  const pathname = usePathname()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "md:hidden",
            onDark && "text-night-foreground hover:bg-white/10 hover:text-white"
          )}
          aria-label="Menü öffnen"
        >
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-72"
        // Erst nach dem Schließen navigieren: Sonst setzt der Dialog Fokus
        // auf den Menü-Knopf der alten Seite zurück.
        onCloseAutoFocus={(event) => {
          if (!target) return
          event.preventDefault()
          router.push(target)
          setTarget(null)
        }}
      >
        <SheetHeader>
          <SheetTitle>{siteConfig.shortName}</SheetTitle>
          <SheetDescription className="sr-only">Navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile Navigation" className="px-4">
          <ul className="grid gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)
                      ? "page"
                      : undefined
                  }
                  onClick={(event) => {
                    event.preventDefault()
                    setTarget(item.href)
                    setOpen(false)
                  }}
                  className="block rounded-md px-3 py-3 text-base hover:bg-accent aria-[current=page]:bg-accent aria-[current=page]:font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
