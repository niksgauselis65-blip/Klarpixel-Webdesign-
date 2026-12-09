import { expect, test } from "@playwright/test"

test("Startseite hat Titel, genau eine h1 und Beschreibung", async ({
  page,
}) => {
  await page.goto("/")
  await expect(page).toHaveTitle(/.+/)
  await expect(page.locator("h1")).toHaveCount(1)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /.{50,}/
  )
  // Unternehmensdaten und FAQ als strukturierte Daten
  const jsonLd = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents()
  const types = jsonLd.map((text) => JSON.parse(text)["@type"])
  expect(types).toEqual(
    expect.arrayContaining(["ProfessionalService", "FAQPage"])
  )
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

test("Navigation führt zum Kontaktbereich", async ({ page, isMobile }) => {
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
  await expect(page).toHaveURL(/#kontakt$/)
  await expect(
    page.getByRole("heading", {
      name: "Lassen Sie uns über Ihr Projekt sprechen",
    })
  ).toBeInViewport()
})

for (const path of ["/", "/impressum", "/datenschutz"]) {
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
