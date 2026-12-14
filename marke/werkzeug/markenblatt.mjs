// Erzeugt das Markenblatt (Übersicht aller Logo-Varianten und Farben).
// Aufruf nach `npm run build`: node markenblatt.mjs  →  ../markenblatt.png
// Liest die fertigen SVGs aus dem Ordner darüber, Farben aus build.mjs.
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const dir = new URL("../", import.meta.url);
const svg = (name) =>
  "data:image/svg+xml;base64," +
  readFileSync(new URL(name, dir)).toString("base64");
// Schrift als data-URL: eine per setContent geladene Seite darf keine file://-Adressen laden
const font = (file) =>
  "data:font/woff2;base64," +
  readFileSync(
    new URL(
      `node_modules/geist/dist/fonts/geist-sans/${file}`,
      import.meta.url,
    ),
  ).toString("base64");

const ACCENT = readFileSync(new URL("build.mjs", import.meta.url), "utf8")
  .match(/const ACCENT = "(#[0-9a-f]{6})"/i)[1]
  .toUpperCase();

const colors = [
  ["Tinte", "#12131A", "#fff"],
  ["Signalpink", ACCENT, "#fff"],
  ["Weiß", "#FFFFFF", "#12131a"],
  ["Grau (Unterzeile)", "#71737D", "#fff"],
];

const html = `<!DOCTYPE html><html><head><style>
@font-face { font-family: G; font-weight: 400; src: url(${font("Geist-Regular.woff2")}); }
@font-face { font-family: G; font-weight: 500; src: url(${font("Geist-Medium.woff2")}); }
@font-face { font-family: G; font-weight: 600; src: url(${font("Geist-SemiBold.woff2")}); }
* { box-sizing: border-box; margin: 0; }
body { width: 1496px; padding: 56px 56px 72px; background: #f3f4f6; font-family: G; color: #12131a; }
h1 { font-size: 28px; font-weight: 600; letter-spacing: -0.01em; }
h2 { font-size: 13px; font-weight: 500; letter-spacing: 0.14em; color: #5f616b; margin: 52px 0 18px; }
.row { display: grid; gap: 20px; }
.card { border-radius: 16px; background: #fff; display: flex; align-items: center; justify-content: center; }
.dark { background: #12131a; color: #a3a5ad; }
.big { height: 208px; } .big img { width: 420px; }
.mid { height: 250px; gap: 36px; }
.cap { display: flex; flex-direction: column; align-items: center; gap: 14px; font-size: 14px; color: #5f616b; }
.dark .cap { color: #8b8d96; }
.sw { height: 130px; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; justify-content: flex-end; font-size: 15px; font-weight: 500; line-height: 1.35; }
.font { height: 130px; justify-content: flex-start; padding: 0 40px; gap: 60px; }
</style></head><body>
<h1>Klarpixel Webdesign – Logo</h1>
<h2>LOGO</h2>
<div class="row" style="grid-template-columns:1fr 1fr">
  <div class="card big"><img src="${svg("logo.svg")}"></div>
  <div class="card big dark"><img src="${svg("logo-negativ.svg")}"></div>
</div>
<h2>BILDMARKE &amp; ICONS</h2>
<div class="row" style="grid-template-columns:1fr 1fr 1fr">
  <div class="card mid">
    <div class="cap"><img src="${svg("bildmarke.svg")}" width="110">Bildmarke</div>
    <div class="cap"><img src="${svg("app-icon.svg")}" width="110">App-Icon</div>
  </div>
  <div class="card mid dark"><div class="cap"><img src="${svg("bildmarke-negativ.svg")}" width="110">Bildmarke negativ</div></div>
  <div class="card mid" style="flex-direction:column;gap:30px">
    <div style="display:flex;align-items:flex-end;gap:36px">
      <div class="cap"><img src="${svg("app-icon.svg")}" width="48">48 px</div>
      <div class="cap"><img src="${svg("favicon.svg")}" width="32">32 px</div>
      <div class="cap"><img src="${svg("favicon.svg")}" width="16">16 px</div>
    </div>
    <div class="cap"><img src="${svg("logo.svg")}" width="140">Logo min. 140 px</div>
  </div>
</div>
<h2>FARBEN</h2>
<div class="row" style="grid-template-columns:repeat(4,1fr)">
  ${colors
    .map(
      ([n, c, t]) =>
        `<div class="sw" style="background:${c};color:${t};${c === "#FFFFFF" ? "border:1px solid #e4e5ea" : ""}">${n}<br>${c}</div>`,
    )
    .join("")}
</div>
<h2>SCHRIFT</h2>
<div class="card font">
  <span style="font-size:40px;font-weight:600;letter-spacing:-0.02em">Geist SemiBold</span>
  <span style="font-size:20px;font-weight:500;letter-spacing:0.3em">GEIST MEDIUM</span>
  <span style="font-size:16px;color:#5f616b">SIL Open Font License · kostenlos, auch kommerziell</span>
</div>
</body></html>`;

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
});
const page = await browser.newPage({
  viewport: { width: 1496, height: 800 },
  deviceScaleFactor: 2,
});
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({
  path: new URL("markenblatt.png", dir).pathname,
  fullPage: true,
});
await browser.close();
console.log("markenblatt.png geschrieben");
