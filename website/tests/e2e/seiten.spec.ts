import { expect, test } from "@playwright/test"

const pages = [
  "/",
  "/leistungen",
  "/leistungen/webdesign",
  "/leistungen/entwicklung",
  "/leistungen/seo-grundlagen",
  "/leistungen/betreuung",
  "/ablauf",
  "/faq",
  "/ueber-mich",
  "/kontakt",
  "/impressum",
  "/datenschutz",
]

for (const path of pages) {
  test(`${path}: eigener Titel, genau eine h1, Beschreibung`, async ({
    page,
  }) => {
    await page.goto(path)
    await expect(page.locator("h1")).toHaveCount(1)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.{50,}/
    )
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${path === "/" ? "" : path}$`)
    )
  })
}

test("Titel sind auf allen Seiten verschieden", async ({ page }) => {
  const titles = new Set<string>()
  for (const path of pages) {
    await page.goto(path)
    titles.add(await page.title())
  }
  expect(titles.size).toBe(pages.length)
})

async function jsonLdTypes(page: import("@playwright/test").Page) {
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents()
  return blocks.map((text) => JSON.parse(text)["@type"])
}

test("strukturierte Daten: Unternehmen, FAQ, Leistung, Brotkrumen", async ({
  page,
}) => {
  await page.goto("/")
  expect(await jsonLdTypes(page)).toContain("ProfessionalService")
  await page.goto("/faq")
  expect(await jsonLdTypes(page)).toEqual(
    expect.arrayContaining(["FAQPage", "BreadcrumbList"])
  )
  await page.goto("/leistungen/webdesign")
  expect(await jsonLdTypes(page)).toEqual(
    expect.arrayContaining(["Service", "BreadcrumbList"])
  )
})

test("Leistungskarten führen zu den Detailseiten", async ({ page }) => {
  await page.goto("/leistungen")
  await page
    .getByRole("link", { name: "SEO-Grundlagen", exact: true })
    .first()
    .click()
  await expect(page).toHaveURL(/\/leistungen\/seo-grundlagen$/)
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "SEO-Grundlagen"
  )
  // Brotkrumen zurück zur Übersicht
  await page
    .getByRole("navigation", { name: "Brotkrumen" })
    .getByRole("link", { name: "Leistungen" })
    .click()
  await expect(page).toHaveURL(/\/leistungen$/)
})

test("Impressum und Datenschutz sind aus dem Footer erreichbar", async ({
  page,
}) => {
  await page.goto("/")
  const footer = page.getByRole("contentinfo")

  await footer.getByRole("link", { name: "Impressum" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Impressum")

  await page.goBack()
  await footer.getByRole("link", { name: "Datenschutz" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Datenschutzerklärung"
  )
})

test("Navigation führt zur Kontaktseite", async ({ page, isMobile }) => {
  await page.goto("/")
  if (isMobile) {
    await page.getByRole("button", { name: "Menü öffnen" }).click()
    await page
      .getByRole("navigation", { name: "Mobile Navigation" })
      .getByRole("link", { name: "Kontakt" })
      .click()
  } else {
    await page
      .getByRole("navigation", { name: "Hauptnavigation" })
      .getByRole("link", { name: "Kontakt" })
      .click()
  }
  await expect(page).toHaveURL(/\/kontakt$/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Lassen Sie uns über Ihr Projekt sprechen"
  )
  await expect(
    page.getByRole("button", { name: "Nachricht senden" })
  ).toBeVisible()
})

for (const path of pages) {
  test(`${path} hat keinen horizontalen Scrollbalken`, async ({ page }) => {
    await page.goto(path)
    // Gegen die echte Bildschirmbreite prüfen: Mobile Browser vergrößern
    // innerWidth bei überlaufendem Inhalt, der Vergleich damit wäre wertlos.
    const { width } = page.viewportSize()!
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth
    )
    expect(scrollWidth).toBeLessThanOrEqual(width)
  })
}

test("Unbekannte Seite liefert 404", async ({ page }) => {
  const response = await page.goto("/gibt-es-nicht")
  expect(response?.status()).toBe(404)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Seite nicht gefunden"
  )
})

test("robots.txt und sitemap.xml sind erreichbar", async ({ request }) => {
  const robots = await request.get("/robots.txt")
  expect(robots.ok()).toBe(true)
  expect(await robots.text()).toContain("Sitemap:")

  const sitemap = await request.get("/sitemap.xml")
  expect(sitemap.ok()).toBe(true)
  expect(await sitemap.text()).toContain("<urlset")
})
