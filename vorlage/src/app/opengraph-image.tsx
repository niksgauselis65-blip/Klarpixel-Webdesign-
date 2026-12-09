import { ImageResponse } from "next/og"

import { siteConfig } from "@/config/site"

// Vorschaubild für Social Media und Messenger. Pro Kunde Farben/Logo anpassen
// oder durch eine statische `opengraph-image.png` (1200×630) ersetzen.
export const alt = siteConfig.name
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0a0a0a",
        color: "#fafafa",
      }}
    >
      <div style={{ fontSize: 72, fontWeight: 700 }}>{siteConfig.name}</div>
      <div style={{ marginTop: 24, fontSize: 32, color: "#a3a3a3" }}>
        {siteConfig.description}
      </div>
    </div>,
    size
  )
}
