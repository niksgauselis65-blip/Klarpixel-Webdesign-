import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

import { siteConfig } from "@/config/site"

export function SiteFooter() {
  const { contact, address } = siteConfig

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <Image
            src="/logo-negativ.svg"
            alt={siteConfig.name}
            width={1487}
            height={344}
            unoptimized
            className="h-9 w-auto"
          />
          <p className="mt-5 max-w-sm text-sm text-white/70">
            Individuelle Websites für kleine und mittlere Unternehmen. Klar
            gestaltet, schnell geladen, gut gefunden.
          </p>
        </div>

        <address className="grid content-start gap-3 text-sm text-white/80 not-italic">
          <span className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {address.street}, {address.postalCode} {address.city}
          </span>
          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 hover:text-white"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 hover:text-white"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            {contact.email}
          </a>
        </address>

        <nav aria-label="Rechtliches">
          <ul className="grid gap-3 text-sm text-white/80">
            {siteConfig.legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl border-t border-white/10 px-4 py-6 text-xs text-white/60 sm:px-6">
        © {siteConfig.name}
      </div>
      {/* Dekorativer Schriftzug als CSS-Inhalt: kein lesbarer Text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mb-[0.22em] text-center text-[22vw] leading-none font-semibold tracking-[-0.06em] text-white/[0.035] select-none before:content-['klarpixel']"
      />
    </footer>
  )
}
