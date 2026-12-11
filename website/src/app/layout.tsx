import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { JsonLd } from "@/components/json-ld"
import { MotionProvider } from "@/components/motion/motion-provider"
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll"
import { ScrollProgress } from "@/components/scroll-progress"
import { siteConfig } from "@/config/site"
import "./globals.css"

// next/font lädt Schriften beim Build herunter und liefert sie selbst aus
// (keine Verbindung zu Google beim Besucher, DSGVO-freundlich).
// Pro Kunde passende Schriften wählen; `--font-display` für Überschriften.
const fontBody = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
})
// Nur für kleine Notizen im Hero, daher nicht vorgeladen.
const fontMono = Geist_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d14" },
  ],
}

// Setzt das Farbschema vor dem ersten Zeichnen, damit nichts aufblitzt:
// gespeicherte Wahl (Schalter im Header), sonst Systemeinstellung.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${fontBody.variable} ${fontMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <noscript>
          {/* Ohne JavaScript: animierte Inhalte sofort zeigen. */}
          <style>{`[data-fade]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <ScrollProgress />
          <a
            href="#inhalt"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow"
          >
            Zum Inhalt springen
          </a>
          <JsonLd />
          <SiteHeader />
          <main id="inhalt" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <RevealOnScroll />
        </MotionProvider>
      </body>
    </html>
  )
}
