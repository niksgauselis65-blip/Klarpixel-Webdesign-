// Zeichnet das Hero-Motiv: ein Ladengeschäft mit Treppengiebel am Abend,
// aufgebaut aus kleinen, abgerundeten Pixeln wie im Klarpixel-Logo.
// Erst wird die Szene weich gemalt, dann in ein Raster aus Pixeln übersetzt:
// Helligkeit bestimmt die Größe, die Farbe kommt aus der Szene.
//
// Aufruf: node scripts/hero-szene.mjs
// Ergebnis: src/assets/hero-szene-840.png und -1440.png (transparent).
// Zwei Größen, jede mit eigenem Raster gezeichnet: Verkleinert der
// Bildoptimierer ein Pixelraster, verschwimmen die Kanten und die Datei
// wird größer statt kleiner. Als PNG mit Farbpalette ist das Raster etwa
// halb so groß wie als WebP, bei gleichem Aussehen.

import { writeFile } from "node:fs/promises"
import { chromium } from "@playwright/test"
import sharp from "sharp"

// Breite der Datei in Pixeln = COLS * Zellgröße
const COLS = 120
const ROWS = 93
const SIZES = [7, 12]

const drawScene = ({ COLS, ROWS, CELL }) => {
  const S = 4 // Auflösung der weich gemalten Vorlage je Zelle
  const src = document.createElement("canvas")
  src.width = COLS * S
  src.height = ROWS * S
  const g = src.getContext("2d")
  const u = (n) => n * S // Rastereinheiten in Vorlagen-Pixel

  const rect = (x, y, w, h, fill) => {
    g.fillStyle = fill
    g.fillRect(u(x), u(y), u(w), u(h))
  }
  const glow = (x, y, r, color, alpha) => {
    const grad = g.createRadialGradient(u(x), u(y), 0, u(x), u(y), u(r))
    grad.addColorStop(0, color.replace("A", alpha))
    grad.addColorStop(1, color.replace("A", 0))
    g.fillStyle = grad
    g.fillRect(u(x - r), u(y - r), u(2 * r), u(2 * r))
  }

  // Himmel: links dunkel (Platz für Text), nach rechts und zum Horizont blauer
  const sky = g.createLinearGradient(0, 0, src.width, src.height * 0.9)
  sky.addColorStop(0, "#0b0d14")
  sky.addColorStop(0.5, "#111733")
  sky.addColorStop(1, "#1b2760")
  g.fillStyle = sky
  g.fillRect(0, 0, src.width, src.height)
  // Wolkenbänke hinter dem Giebel
  glow(100, 14, 30, "rgba(64,88,180,A)", 0.6)
  glow(118, 36, 20, "rgba(72,96,190,A)", 0.45)
  glow(70, 8, 18, "rgba(56,78,160,A)", 0.3)

  // Nachbarhaus links (Satteldach), schlichter und dunkler
  g.fillStyle = "#323a5c"
  g.beginPath()
  g.moveTo(u(14), u(46))
  g.lineTo(u(33), u(30))
  g.lineTo(u(52), u(46))
  g.lineTo(u(52), u(84))
  g.lineTo(u(14), u(84))
  g.closePath()
  g.fill()
  for (const [x, y] of [
    [19, 52],
    [30, 52],
    [41, 52],
    [19, 66],
    [41, 66],
  ])
    rect(x, y, 6, 8, "#121628")
  rect(19, 66, 6, 8, "#b98a4e") // ein Fenster mit Licht

  // Nachbarhaus rechts, angeschnitten
  rect(104, 34, 16, 50, "#2b3252")
  rect(109, 42, 6, 9, "#121628")
  rect(109, 58, 6, 9, "#121628")

  // Haupthaus: Fassade mit Treppengiebel
  const facade = g.createLinearGradient(0, u(4), 0, u(84))
  facade.addColorStop(0, "#c9cedd")
  facade.addColorStop(1, "#7d849e")
  g.fillStyle = facade
  g.fillRect(u(52), u(22), u(52), u(62))
  for (let k = 0; k < 6; k++) {
    g.fillRect(u(52 + 4 * k), u(22 - 3 * (k + 1)), u(52 - 8 * k), u(3))
  }
  // Ziegelfugen: jede zweite Zeile minimal dunkler
  g.fillStyle = "rgba(10,14,30,0.12)"
  for (let y = 5; y < 84; y += 2) g.fillRect(u(52), u(y), u(52), u(1))

  // Fenster: Rahmen hell, Scheibe dunkel, eines mit warmem Licht
  const win = (x, y, w, h, lit) => {
    rect(x - 0.75, y - 0.75, w + 1.5, h + 1.5, "#e6e9f2")
    rect(x, y, w, h, lit ? "#f2b45a" : "#0f1326")
    if (lit) {
      const inner = g.createLinearGradient(0, u(y), 0, u(y + h))
      inner.addColorStop(0, "#ffd28a")
      inner.addColorStop(1, "#e08f3c")
      g.fillStyle = inner
      g.fillRect(u(x), u(y), u(w), u(h))
    }
  }
  win(58, 28, 8, 12, false)
  win(74, 28, 8, 12, false)
  win(90, 28, 8, 12, false)
  win(58, 45, 8, 12, false)
  win(74, 45, 8, 12, true)
  win(90, 45, 8, 12, false)
  win(75, 10, 6, 7, false) // Giebelfenster

  // Markise über dem Schaufenster, gestreift
  for (let i = 0; i < 9; i++) {
    rect(54 + i * 4, 61, 4, 4, i % 2 ? "#e6e9f2" : "#4a66ff")
  }
  // Schaufenster mit warmem Licht
  const shop = g.createLinearGradient(0, u(66), 0, u(83))
  shop.addColorStop(0, "#ffe0a6")
  shop.addColorStop(1, "#e6953f")
  g.fillStyle = shop
  g.fillRect(u(56), u(66), u(30), u(17))
  rect(70.5, 66, 1, 17, "#b07a3a")
  // Regale mit Ware im Schaufenster
  for (const y of [72, 78]) rect(57, y, 28, 0.8, "#b9773a")
  for (const [x, y, w, h] of [
    [59, 68.5, 3, 3.5],
    [64, 69.5, 2, 2.5],
    [74, 68.5, 4, 3.5],
    [80, 69, 2.5, 3],
    [60, 74.5, 4, 3.5],
    [76, 75, 3, 3],
  ])
    rect(x, y, w, h, "#c98a45")
  // Tür mit Glaseinsatz
  rect(90, 65, 9, 19, "#2a2f44")
  rect(92, 67, 5, 8, "#f0b65e")

  // Lichtschein aus dem Laden auf Fassade und Gehweg
  glow(71, 80, 26, "rgba(255,180,100,A)", 0.35)
  glow(71, 88, 20, "rgba(255,190,110,A)", 0.5)
  glow(94, 86, 8, "rgba(255,190,110,A)", 0.35)

  // Gehweg und Straße
  rect(0, 84, COLS, 1, "#3b4363")
  const street = g.createLinearGradient(0, u(85), 0, u(ROWS))
  street.addColorStop(0, "#1c2340")
  street.addColorStop(1, "#0e1226")
  g.fillStyle = street
  g.fillRect(0, u(85), src.width, u(ROWS - 85))

  // Laterne mit warmem Licht
  rect(30.6, 49, 1, 35, "#5d6582")
  rect(29.6, 45.5, 3, 3.5, "#ffd9a0")
  glow(31, 47, 10, "rgba(255,200,120,A)", 0.4)

  // Fahrrad vor dem Laden (Münsterland)
  g.strokeStyle = "#d7dbe8"
  g.lineWidth = u(1.1)
  const ring = (x, y, r) => {
    g.beginPath()
    g.arc(u(x), u(y), u(r), 0, Math.PI * 2)
    g.stroke()
  }
  ring(39, 80, 4)
  ring(50, 80, 4)
  g.beginPath()
  g.moveTo(u(39), u(80))
  g.lineTo(u(43.5), u(74))
  g.lineTo(u(48.5), u(74))
  g.lineTo(u(50), u(80))
  g.moveTo(u(43.5), u(74))
  g.lineTo(u(45), u(80))
  g.lineTo(u(48.5), u(74))
  g.moveTo(u(42.5), u(72.5))
  g.lineTo(u(45), u(72.5))
  g.moveTo(u(48.5), u(74))
  g.lineTo(u(48), u(71.5))
  g.lineTo(u(50), u(71.5))
  g.stroke()

  // In ein Raster mitteln
  const grid = document.createElement("canvas")
  grid.width = COLS
  grid.height = ROWS
  const gg = grid.getContext("2d", { willReadFrequently: true })
  gg.imageSmoothingEnabled = true
  gg.imageSmoothingQuality = "high"
  gg.drawImage(src, 0, 0, COLS, ROWS)
  const px = gg.getImageData(0, 0, COLS, ROWS).data

  // Ausgabe: abgerundete Pixel, Größe nach Helligkeit
  const out = document.createElement("canvas")
  out.width = COLS * CELL
  out.height = ROWS * CELL
  const o = out.getContext("2d")

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const i = (y * COLS + x) * 4
      let [r, gr, b] = [px[i], px[i + 1], px[i + 2]]
      // Ränder weich in den Seitenhintergrund auslaufen lassen
      const fadeLeft = Math.min(1, x / 18)
      const fadeRight = Math.min(1, (COLS - 1 - x) / 8)
      const fadeTop = Math.min(1, y / 4)
      const fadeBottom = Math.min(1, (ROWS - 1 - y) / 6)
      const fade = fadeLeft * fadeRight * fadeTop * fadeBottom
      const light = ((0.2126 * r + 0.7152 * gr + 0.0722 * b) / 255) * fade
      if (light < 0.06) continue
      const grain =
        0.92 + (0.16 * (((x * 73856093) ^ (y * 19349663)) % 997)) / 997
      const size = Math.min(
        CELL * 0.84,
        CELL * (0.16 + 0.78 * Math.pow(light * grain, 0.8))
      )
      // Kleine Pixel wirken dunkler: Farbe leicht anheben
      const lift = 1 + 0.35 * (1 - light)
      r = Math.min(255, r * lift)
      gr = Math.min(255, gr * lift)
      b = Math.min(255, b * lift)
      o.fillStyle = `rgba(${r | 0},${gr | 0},${b | 0},${Math.min(1, 0.35 + fade)})`
      const off = (CELL - size) / 2
      o.beginPath()
      o.roundRect(x * CELL + off, y * CELL + off, size, size, size * 0.24)
      o.fill()
    }
  }
  return out.toDataURL("image/png")
}

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
})
const page = await browser.newPage()
for (const CELL of SIZES) {
  const dataUrl = await page.evaluate(drawScene, { COLS, ROWS, CELL })
  const data = await sharp(Buffer.from(dataUrl.split(",")[1], "base64"))
    .png({ palette: true, colours: 128, dither: 0, effort: 10 })
    .toBuffer()
  const out = new URL(
    `../src/assets/hero-szene-${COLS * CELL}.png`,
    import.meta.url
  )
  await writeFile(out, data)
  console.log(`${out.pathname}: ${(data.length / 1024).toFixed(0)} KB`)
}
await browser.close()
