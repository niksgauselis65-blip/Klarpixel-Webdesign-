import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

import { services } from "@/config/services"
import { siteConfig } from "@/config/site"

export function SiteFooter() {
  const { contact, address } = siteConfig

  return (
    <footer
      data-header-dark
      className="bg-ink text-white dark:border-t dark:border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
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

        <nav aria-label="Leistungen">
          <h2 className="text-sm font-medium text-white">Leistungen</h2>
          <ul className="mt-4 grid gap-3 text-sm text-white/80">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/leistungen/${s.slug}`}
                  className="hover:text-white"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Seiten">
          <h2 className="text-sm font-medium text-white">Klarpixel</h2>
          <ul className="mt-4 grid gap-3 text-sm text-white/80">
            {[...siteConfig.nav, ...siteConfig.legalNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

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
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="border-t border-white/10 py-6 text-xs text-white/60">
          © {siteConfig.name}
        </p>
      </div>
    </footer>
  )
}
