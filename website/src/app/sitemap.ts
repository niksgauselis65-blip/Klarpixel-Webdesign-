import type { MetadataRoute } from "next"

import { services } from "@/config/services"
import { siteConfig } from "@/config/site"

// Neue Seiten hier eintragen. Kein `new Date()`: mit Cache Components würde die
// Sitemap sonst bei jedem Aufruf neu erzeugt statt beim Build.
const routes = [
  { path: "/", priority: 1 },
  { path: "/leistungen", priority: 0.9 },
  ...services.map((s) => ({ path: `/leistungen/${s.slug}`, priority: 0.8 })),
  { path: "/ablauf", priority: 0.6 },
  { path: "/faq", priority: 0.6 },
  { path: "/ueber-mich", priority: 0.6 },
  { path: "/kontakt", priority: 0.8 },
  { path: "/impressum", priority: 0.2 },
  { path: "/datenschutz", priority: 0.2 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    priority,
  }))
}
