import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/#kontakt")
})

test("zeigt Fehlermeldungen bei leerem Formular", async ({ page }) => {
  await page.getByRole("button", { name: "Nachricht senden" }).click()

  await expect(page.getByText("Bitte geben Sie Ihren Namen ein.")).toBeVisible()
  await expect(
    page.getByText("Bitte geben Sie eine gültige E-Mail-Adresse ein.")
  ).toBeVisible()
  await expect(
    page.getByText("Bitte schreiben Sie mindestens 10 Zeichen.")
  ).toBeVisible()
  await expect(
    page.getByText("Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.")
  ).toBeVisible()
  await expect(page.getByLabel("Name", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true"
  )
})

test("sendet ein gültiges Formular", async ({ page }) => {
  await page.getByLabel("Name", { exact: true }).fill("Erika Musterfrau")
  await page.getByLabel("E-Mail").fill("erika@example.de")
  await page
    .getByLabel("Nachricht")
    .fill("Ich hätte gern ein Angebot für eine neue Website.")
  await page.getByRole("checkbox").check()
  await page.getByRole("button", { name: "Nachricht senden" }).click()

  await expect(page.getByRole("status")).toContainText(
    "Vielen Dank für Ihre Nachricht!"
  )
})
