import { expect, test, type Page } from "@playwright/test";

const pdf = "/documents/Mohamed-Jalloh-Resume.pdf";
const section = (page: Page) => page.getByRole("region", { name: "Résumé", exact: true });
const view = (page: Page) => section(page).getByRole("button", { name: "View résumé" });
const dialog = (page: Page) => page.getByRole("dialog", { name: "Software Engineering Résumé" });
const close = (page: Page) => dialog(page).getByRole("button", { name: "Close résumé" });

async function openResume(page: Page) {
  await view(page).click();
  await expect(dialog(page)).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await page.goto("/about");
  await expect(section(page)).toBeVisible();
});

test("RESUME-001: card and controls", async ({ page }) => {
  await expect(section(page).getByRole("heading", { name: "Software Engineering Résumé" })).toBeVisible();
  await expect(view(page)).toHaveAttribute("aria-haspopup", "dialog");
  await expect(section(page).getByRole("link", { name: "Download PDF" })).toHaveAttribute("href", pdf);
  await expect(dialog(page)).toHaveCount(0);
});

test("RESUME-002: actual PDF asset", async ({ request }) => {
  const response = await request.get(pdf);
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("RESUME-003: accessible dialog and preview", async ({ page }) => {
  await openResume(page);
  await expect(close(page)).toBeFocused();
  await expect(dialog(page).locator("iframe")).toHaveAttribute("title", "Mohamed Jalloh résumé PDF");
  await expect(dialog(page).locator("iframe")).toHaveAttribute("src", pdf);
});

test("RESUME-004: close restores focus", async ({ page }) => {
  await openResume(page);
  await close(page).click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(view(page)).toBeFocused();
});

test("RESUME-005: Escape dismisses viewer", async ({ page }) => {
  await openResume(page);
  await page.keyboard.press("Escape");
  await expect(dialog(page)).toHaveCount(0);
  await expect(view(page)).toBeFocused();
  await expect(page).toHaveURL(/\/about$/);
});

test("RESUME-006: downloads from card and dialog", async ({ page }) => {
  async function verifyDownload(link: ReturnType<Page["getByRole"]>) {
    const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
    expect(download.suggestedFilename()).toBe("Mohamed-Jalloh-Resume.pdf");
    expect(await download.failure()).toBeNull();
  }
  await verifyDownload(section(page).getByRole("link", { name: "Download PDF" }));
  await openResume(page);
  await verifyDownload(dialog(page).getByRole("link", { name: "Download PDF" }));
});

test("RESUME-007: original PDF link", async ({ page }) => {
  await openResume(page);
  const link = dialog(page).getByRole("link", { name: "Open original (new tab)" });
  await expect(link).toHaveAttribute("href", pdf);
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /noopener/);
});

test.describe("Compact résumé", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("RESUME-008: mobile bounds and scroll lock", async ({ page }) => {
    await view(page).scrollIntoViewIfNeeded();
    const overflow = await page.evaluate(() => document.documentElement.style.overflow);
    await openResume(page);
    await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");
    await expect.poll(() => dialog(page).evaluate(el => {
      const rect = el.getBoundingClientRect();
      return rect.left >= -1 && rect.right <= window.innerWidth + 1 && rect.top >= -1 && rect.bottom <= window.innerHeight + 1;
    })).toBe(true);
    await close(page).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(view(page)).toBeFocused();
    await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe(overflow);
  });
});

