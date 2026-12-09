// Erzeugt alle Logo-Dateien für Klarpixel (Konzept B „Fokus-Raster“).
// Aufruf: node build.mjs <ausgabeordner>
import { mkdir, writeFile } from "node:fs/promises"
import { readFileSync } from "node:fs"
import opentype from "opentype.js"
import sharp from "sharp"
import pngToIco from "png-to-ico"

const out = process.argv[2]
await mkdir(`${out}/png`, { recursive: true })

const FONT_DIR = "node_modules/geist/dist/fonts/geist-sans"
const semibold = opentype.parse(readFileSync(`${FONT_DIR}/Geist-SemiBold.ttf`).buffer)
const medium = opentype.parse(readFileSync(`${FONT_DIR}/Geist-Medium.ttf`).buffer)

const INK = "#12131a"
const WHITE = "#ffffff"
const ACCENT = "#3d5afe"

// Helligkeitsverlauf: von unscharf (oben links) zu klar (unten rechts).
const STEPS = [
  [0.12, 0.22, 0.38],
  [0.22, 0.45, 0.7],
  [0.38, 0.7, null], // null = Akzentpixel
]
// Für winzige Größen (Favicon) mit mehr Kontrast.
const STEPS_SMALL = [
  [0.2, 0.32, 0.5],
  [0.32, 0.58, 0.82],
  [0.5, 0.82, null],
]

const CELL = 100
const GAP = 22
const RADIUS = 22
const MARK = CELL * 3 + GAP * 2 // 344

/** Mischt Vordergrund mit Hintergrund → deckende Farbe (druckfreundlich). */
function mix(fg, bg, alpha) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [a, b] = [p(fg), p(bg)]
  return (
    "#" +
    a
      .map((v, i) => Math.round(v * alpha + b[i] * (1 - alpha)))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  )
}

function mark({ x = 0, y = 0, scale = 1, fg, bg, steps = STEPS }) {
  const rects = []
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const a = steps[r][c]
      const fill = a === null ? ACCENT : mix(fg, bg, a)
      const s = CELL * scale
      rects.push(
        `<rect x="${round(x + c * (CELL + GAP) * scale)}" y="${round(y + r * (CELL + GAP) * scale)}" width="${round(s)}" height="${round(s)}" rx="${round(RADIUS * scale)}" fill="${fill}"/>`
      )
    }
  }
  return rects.join("")
}

function round(n) {
  return Math.round(n * 100) / 100
}

/** Text als Pfad mit Laufweite (tracking in em). Gibt Pfad und Breite zurück. */
function textPath(font, text, size, x, baseline, tracking) {
  const parts = []
  let cursor = x
  const glyphs = font.stringToGlyphs(text)
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(cursor, baseline, size).toPathData(2))
    let adv = (g.advanceWidth / font.unitsPerEm) * size
    if (i < glyphs.length - 1) {
      adv += (font.getKerningValue(g, glyphs[i + 1]) / font.unitsPerEm) * size
      adv += tracking * size
    }
    cursor += adv
  })
  return { d: parts.join(""), width: cursor - x }
}

// Schriftzug: „klarpixel“ oben bündig mit dem Raster, „WEBDESIGN“ unten bündig.
const WORD_SIZE = 268
const SUB_SIZE = 70
const GAP_X = 104
const kTop = (semibold.charToGlyph("k").getBoundingBox().y2 / semibold.unitsPerEm) * WORD_SIZE
const wordBaseline = kTop
const capH = (medium.charToGlyph("W").getBoundingBox().y2 / medium.unitsPerEm) * SUB_SIZE
const word = textPath(semibold, "klarpixel", WORD_SIZE, MARK + GAP_X, wordBaseline, -0.03)
const sub = textPath(medium, "WEBDESIGN", SUB_SIZE, MARK + GAP_X + 6, MARK, 0.42)

const PAD = 0
const lockupW = Math.ceil(MARK + GAP_X + Math.max(word.width, sub.width) + PAD)
const lockupH = MARK

function lockup({ fg, bg, background }) {
  const subColor = mix(fg, bg, 0.62)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lockupW} ${lockupH}" width="${lockupW}" height="${lockupH}" role="img" aria-label="Klarpixel Webdesign">
<title>Klarpixel Webdesign</title>${background ? `<rect width="100%" height="100%" fill="${bg}"/>` : ""}
${mark({ fg, bg })}
<path fill="${fg}" d="${word.d}"/>
<path fill="${subColor}" d="${sub.d}"/>
</svg>
`
}

function markSvg({ fg, bg }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK} ${MARK}" width="${MARK}" height="${MARK}" role="img" aria-label="Klarpixel">
<title>Klarpixel</title>
${mark({ fg, bg })}
</svg>
`
}

/** App-Icon: dunkle Fläche mit Raster. `small` für Favicons. */
function iconSvg({ size = 512, rounded = true, small = false }) {
  const inner = size * (small ? 0.74 : 0.56)
  const scale = inner / MARK
  const off = (size - inner) / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
<rect width="${size}" height="${size}" rx="${rounded ? size * 0.22 : 0}" fill="${INK}"/>
${mark({ x: off, y: off, scale, fg: WHITE, bg: INK, steps: small ? STEPS_SMALL : STEPS })}
</svg>
`
}

const files = {
  "logo.svg": lockup({ fg: INK, bg: WHITE }),
  "logo-negativ.svg": lockup({ fg: WHITE, bg: INK }),
  "bildmarke.svg": markSvg({ fg: INK, bg: WHITE }),
  "bildmarke-negativ.svg": markSvg({ fg: WHITE, bg: INK }),
  "app-icon.svg": iconSvg({}),
  "favicon.svg": iconSvg({ size: 64, small: true }),
}
for (const [name, svg] of Object.entries(files)) {
  await writeFile(`${out}/${name}`, svg)
}

const png = (svg, w, file, opts = {}) =>
  sharp(Buffer.from(svg), { density: 300 })
    .resize(w)
    .flatten(opts.flatten ? { background: opts.flatten } : false)
    .png()
    .toFile(`${out}/png/${file}`)

// Logos mit etwas Rand und transparentem Hintergrund
await png(files["logo.svg"], 1200, "logo-1200.png")
await png(files["logo-negativ.svg"], 1200, "logo-negativ-1200.png")
await png(files["bildmarke.svg"], 512, "bildmarke-512.png")
await png(iconSvg({ size: 512 }), 512, "app-icon-512.png")
await png(iconSvg({ size: 512 }), 192, "app-icon-192.png")
// Apple: keine runden Ecken (iOS rundet selbst)
await png(iconSvg({ size: 512, rounded: false }), 180, "apple-touch-icon.png")
// Social-Media-Profilbild: quadratisch, randlos
await png(iconSvg({ size: 512, rounded: false }), 800, "profilbild-800.png")

const icoSizes = [16, 32, 48]
const icoPngs = await Promise.all(
  icoSizes.map((s) =>
    sharp(Buffer.from(iconSvg({ size: 64, small: true })), { density: 300 })
      .resize(s)
      .png()
      .toBuffer()
  )
)
await writeFile(`${out}/favicon.ico`, await pngToIco(icoPngs))

console.log("Lockup", lockupW, "x", lockupH, "Wort", Math.round(word.width), "Unterzeile", Math.round(sub.width))
