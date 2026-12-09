// Lighthouse gegen den Produktions-Build, mobil und Desktop.
// Voraussetzung: `npm run build`. Berichte landen in ./lighthouse/.
// Aufruf: npm run lighthouse  (optional: LH_URL=https://kunde.de npm run lighthouse)
import { spawn } from "node:child_process"
import { mkdir, writeFile } from "node:fs/promises"
import { chromium } from "@playwright/test"
import * as chromeLauncher from "chrome-launcher"
import lighthouse from "lighthouse"
import desktopConfig from "lighthouse/core/config/desktop-config.js"

const MIN_SCORE = Number(process.env.LH_MIN_SCORE ?? 95)
const PORT = 3200
const externalUrl = process.env.LH_URL
const url = externalUrl ?? `http://localhost:${PORT}/`

let server
if (!externalUrl) {
  // Läuft dort schon etwas, würde sonst ein alter Stand gemessen.
  if (await isUp(url)) {
    throw new Error(
      `Port ${PORT} ist belegt. Bitte den dortigen Server beenden und erneut starten.`
    )
  }
  // Next.js direkt mit Node starten (ohne npx-Wrapper), damit kill() den
  // Server selbst beendet und kein Prozess mit altem Build weiterläuft.
  server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)],
    { stdio: "ignore" }
  )
  await waitFor(url)
}

// Nutzt den Chromium von Playwright, falls CHROME_PATH nicht gesetzt ist.
const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH ?? chromium.executablePath(),
  chromeFlags: ["--headless=new", "--no-sandbox"],
})

const categories = ["performance", "accessibility", "best-practices", "seo"]
let failed = false

try {
  await mkdir("lighthouse", { recursive: true })

  for (const [name, config] of [
    ["mobil", undefined],
    ["desktop", desktopConfig],
  ]) {
    const result = await lighthouse(
      url,
      { port: chrome.port, output: "html", onlyCategories: categories },
      config
    )
    await writeFile(`lighthouse/${name}.html`, result.report)

    console.log(`\n${name}`)
    for (const id of categories) {
      const score = Math.round(result.lhr.categories[id].score * 100)
      const ok = score >= MIN_SCORE
      if (!ok) failed = true
      console.log(`  ${ok ? "✓" : "✗"} ${id.padEnd(15)} ${score}`)
    }
  }
} finally {
  await chrome.kill()
  server?.kill()
}

console.log(`\nBerichte: lighthouse/mobil.html, lighthouse/desktop.html`)
if (failed) {
  console.error(`Mindestens eine Kategorie liegt unter ${MIN_SCORE}.`)
  process.exit(1)
}

async function isUp(target) {
  try {
    return (await fetch(target)).ok
  } catch {
    return false
  }
}

async function waitFor(target) {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) {
      throw new Error("Next.js-Server wurde unerwartet beendet.")
    }
    if (await isUp(target)) return
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error(
    `Server unter ${target} nicht erreichbar. Vorher "npm run build" ausführen.`
  )
}
