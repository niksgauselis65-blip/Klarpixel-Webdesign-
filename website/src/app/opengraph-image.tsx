import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { siteConfig } from "@/config/site"

export const alt = `${siteConfig.name} – Individuelle Websites für Unternehmen`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const geistSemiBold = await readFile(
  join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")
)

const INK = "#12131a"
const ACCENT = "#3d5afe"
const STEPS = [0.12, 0.22, 0.38, 0.22, 0.45, 0.7, 0.38, 0.7, 1]

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 96px",
        background: INK,
        color: "#ffffff",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
        <div style={{ fontSize: 30, color: "#8b9cff", letterSpacing: 6 }}>
          KLARPIXEL WEBDESIGN
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 72,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          Websites, die klar wirken und schnell laden.
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", width: 300, gap: 18 }}>
        {STEPS.map((opacity, i) => (
          <div
            key={i}
            style={{
              width: 88,
              height: 88,
              borderRadius: 20,
              background: i === 8 ? ACCENT : "#ffffff",
              opacity: i === 8 ? 1 : opacity,
            }}
          />
        ))}
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Geist", data: geistSemiBold, weight: 600 }],
    }
  )
}
