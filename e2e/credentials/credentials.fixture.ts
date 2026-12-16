import { expect, test, type Page } from "@playwright/test";

const cards = (page: Page) => page.locator(".credential-card");
const card = (page: Page, issuer: string) => cards(page).filter({ has: page.locator("summary strong", { hasText: new RegExp(`^${issuer}$`) }) });
const viewer = (page: Page) => page.getByRole("dialog");
async function openCertificate(page: Page, issuer: string) {
  const item = card(page, issuer);
  await item.locator("summary").click();
  const trigger = item.getByRole("button", { name: "View certificate" });
  await trigger.click();
  await expect(viewer(page)).toBeVisible();
  return trigger;
}

test.beforeEach(async ({ page }) => {
  await page.route("**/__credential-fixtures/image.svg", route => route.fulfill({
    contentType: "image/svg+xml",
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="gray"/><text x="20" y="40">TEST ONLY</text></svg>',
  }));
  await page.route("**/__credential-fixtures/sample.pdf", route => route.fulfill({ path: new URL("./sample.pdf", import.meta.url).pathname, contentType: "application/pdf" }));
  await page.goto("/about");
  await page.getByRole("button", { name: "Education", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Education & Certifications" })).toBeVisible();
});

test.describe("Desktop credentials", () => {
  test.use({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false });
  test("CREDENTIAL-001: all three credentials and profile tabs", async ({ page }) => {
    await expect(cards(page)).toHaveCount(3);
    for (const issuer of ["Coding Temple", "Meta", "IBM"]) await expect(card(page, issuer).locator("summary")).toBeVisible();
    await page.getByRole("button", { name: "Experience", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Professional Experience" })).toBeVisible();
    await expect(cards(page)).toHaveCount(0);
    await page.getByRole("button", { name: "Journey", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Engineering Journey" })).toBeVisible();
  });
  test("CREDENTIAL-002: independent disclosure", async ({ page }) => {
    const first = card(page, "Coding Temple");
    const second = card(page, "Meta");
    await first.locator("summary").click();
    await second.locator("summary").click();
    await expect(first).toHaveJSProperty("open", true);
    await expect(second).toHaveJSProperty("open", true);
    await first.locator("summary").click();
    await expect(first).toHaveJSProperty("open", false);
    await expect(second).toHaveJSProperty("open", true);
  });
  test("CREDENTIAL-003: keyboard disclosure", async ({ page }) => {
    const item = card(page, "IBM");
    const summary = item.locator("summary");
    await summary.focus();
    await summary.press("Enter");
    await expect(item).toHaveJSProperty("open", true);
    await summary.press("Space");
    await expect(item).toHaveJSProperty("open", false);
  });
  test("CREDENTIAL-004: missing certificate", async ({ page }) => {
    const item = card(page, "IBM");
    await item.locator("summary").click();
    await expect(item.getByText("Certificate preview not yet available.")).toBeVisible();
    await expect(item.getByRole("button", { name: "View certificate" })).toHaveCount(0);
    await expect(item.getByRole("link")).toHaveCount(0);
  });
  test("CREDENTIAL-005: image viewer", async ({ page }) => {
    await openCertificate(page, "Coding Temple");
    const image = viewer(page).getByRole("img");
    await expect(image).toHaveAttribute("alt", "Coding Temple — Certificate, Software Engineering");
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await expect(viewer(page).getByRole("link", { name: "Open original certificate (new tab)" })).toHaveAttribute("href", "/__credential-fixtures/image.svg");
  });
  test("CREDENTIAL-006: PDF viewer wiring and response", async ({ page }) => {
    const response = page.waitForResponse(r => r.url().endsWith("/__credential-fixtures/sample.pdf"));
    await openCertificate(page, "Meta");
    const pdf = await response;
    expect(pdf.ok()).toBe(true);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    await expect(viewer(page).locator("iframe")).toHaveAttribute("title", "Meta certificate PDF");
    await expect(viewer(page).locator("iframe")).toHaveAttribute("src", "/__credential-fixtures/sample.pdf");
    await expect(viewer(page).getByRole("link", { name: "Open original certificate (new tab)" })).toHaveAttribute("href", "/__credential-fixtures/sample.pdf");
  });
  test("CREDENTIAL-007: verification metadata", async ({ page }) => {
    const item = card(page, "Coding Temple");
    await item.locator("summary").click();
    await expect(item.getByText("Credential ID: TEST-001")).toBeVisible();
    await expect(item.getByText("Fixture skill", { exact: true })).toBeVisible();
    const link = item.getByRole("link", { name: "Verify credential (new tab)" });
    await expect(link).toHaveAttribute("href", "https://example.invalid/verify-test");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  });
  test("CREDENTIAL-008: dismissal and focus restoration", async ({ page }) => {
    const trigger = await openCertificate(page, "Coding Temple");
    await expect(viewer(page).getByRole("button", { name: "Close certificate" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(viewer(page)).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await viewer(page).getByRole("button", { name: "Close certificate" }).click();
    await expect(viewer(page)).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
  test("CREDENTIAL-010: broken image fallback", async ({ page }) => {
    await page.route("**/__credential-fixtures/image.svg", route => route.fulfill({ status: 404, body: "Missing test image" }));
    await openCertificate(page, "Coding Temple");
    await expect(viewer(page).getByRole("status")).toHaveText("Certificate image unavailable.");
    await expect(viewer(page).getByRole("img")).toHaveCount(0);
  });
});

test.describe("Compact credentials", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("CREDENTIAL-009: mobile viewer and scroll lock", async ({ page }) => {
    const rootOverflow = () => page.evaluate(() => document.documentElement.style.overflow);
    const before = await rootOverflow();
    const trigger = await openCertificate(page, "Coding Temple");
    await expect.poll(rootOverflow).toBe("hidden");
    await expect.poll(() => viewer(page).evaluate(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= window.innerWidth + 1 && r.top >= 0 && r.bottom <= window.innerHeight + 1; })).toBe(true);
    await viewer(page).getByRole("button", { name: "Close certificate" }).click();
    await expect(viewer(page)).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expect.poll(rootOverflow).toBe(before);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  });
});
