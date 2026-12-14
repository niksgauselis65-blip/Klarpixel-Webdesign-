import { expect, test } from "@playwright/test"

test("FAQ lässt sich öffnen und schließen", async ({ page }) => {
  await page.goto("/faq")
  const item = page.locator("details", { hasText: "Was kostet eine Website?" })
  const question = item.locator("summary")
  const answer = page.getByText("Nach einem kostenlosen Erstgespräch")

  await question.click()
  await expect(answer).toBeVisible()
  await expect(item).toHaveAttribute("open", "")

  await question.click()
  await expect(answer).toBeHidden()
})

test("FAQ: immer nur eine Antwort offen, auch per Tastatur", async ({
  page,
}) => {
  await page.goto("/faq")
  const first = page.locator("details", { hasText: "Was kostet eine Website?" })
  const second = page.locator("details", {
    hasText: "Wie lange dauert es bis zur fertigen Website?",
  })

  await first.locator("summary").focus()
  await page.keyboard.press("Enter")
  await expect(first).toHaveAttribute("open", "")

  await second.locator("summary").focus()
  await page.keyboard.press("Space")
  await expect(second).toHaveAttribute("open", "")
  await expect(first).not.toHaveAttribute("open")
})

test("Hauptnavigation markiert die aktuelle Seite", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Die Desktop-Navigation ist mobil ausgeblendet")
  await page.goto("/leistungen/betreuung")
  const nav = page.getByRole("navigation", { name: "Hauptnavigation" })
  await expect(nav.getByRole("link", { name: "Leistungen" })).toHaveAttribute(
    "aria-current",
    "page"
  )
  await page.goto("/ablauf")
  await expect(nav.getByRole("link", { name: "Ablauf" })).toHaveAttribute(
    "aria-current",
    "page"
  )
  await expect(nav.getByRole("link", { name: "FAQ" })).not.toHaveAttribute(
    "aria-current"
  )
})

test("Bei „Bewegung reduzieren“ ist alles sofort sichtbar und vollständig", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  // Notizen im Hero stehen ohne Einblenden da
  const note = page.getByText("Neue Anfrage", { exact: true })
  await expect(note).toBeVisible()
  const opacity = await note.evaluate(
    (el) => getComputedStyle(el.closest(".kp-arrive") ?? el).opacity
  )
  expect(opacity).toBe("1")
  // Lighthouse-Ringe zeigen den Endwert
  await page.locator("text=Messbar schnell").scrollIntoViewIfNeeded()
  await expect(page.getByText("100 von 100 Punkten").first()).toBeAttached()
})

test.describe("ohne JavaScript", () => {
  test.use({ javaScriptEnabled: false })

  test("alle Abschnitte sind sichtbar", async ({ page }) => {
    await page.goto("/")
    for (const name of [
      "Aus Unschärfe wird Klarheit",
      "Was wir für Sie übernehmen",
      "In vier klaren Schritten online",
      "Lassen Sie uns über Ihr Projekt sprechen",
    ]) {
      const heading = page.getByRole("heading", { name })
      await heading.scrollIntoViewIfNeeded()
      const opacity = await heading.evaluate(
        (el) => getComputedStyle(el.closest("[data-fade]") ?? el).opacity
      )
      expect(opacity).toBe("1")
    }
  })
})

test("Farbschema folgt dem System und der Schalter merkt sich die Wahl", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto("/")
  const html = page.locator("html")
  await expect(html).toHaveClass(/\bdark\b/)

  await page
    .getByRole("button", { name: "Helles oder dunkles Farbschema" })
    .click()
  await expect(html).not.toHaveClass(/\bdark\b/)

  await page.reload()
  await expect(html).not.toHaveClass(/\bdark\b/)
})
