import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"

// Neue Seiten hier eintragen. Kein `new Date()`: mit Cache Components würde die
// Sitemap sonst bei jedem Aufruf neu erzeugt statt beim Build.
const routes = [
  { path: "/", priority: 1 },
  { path: "/impressum", priority: 0.2 },
  { path: "/datenschutz", priority: 0.2 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    priority,
  }))
}
