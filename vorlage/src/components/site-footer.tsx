import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

import { siteConfig } from "@/config/site"

export function SiteFooter() {
  const { contact, address } = siteConfig

  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>

        <address className="grid gap-3 text-sm not-italic">
          <span className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {address.street}, {address.postalCode} {address.city}
          </span>
          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 hover:underline"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 hover:underline"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            {contact.email}
          </a>
        </address>

        <nav aria-label="Rechtliches" className="md:justify-self-end">
          <ul className="grid gap-2 text-sm">
            {siteConfig.legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t py-6 text-center text-xs text-muted-foreground">
        © {siteConfig.name}
      </p>
    </footer>
  )
}
