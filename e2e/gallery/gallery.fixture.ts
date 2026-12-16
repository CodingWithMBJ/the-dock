import { expect, test, type Page, type Locator } from "@playwright/test";

const gallery = (page: Page) => page.locator("[data-project-gallery]");
const choose = (page: Page, name: string) => page.locator(".project-selector").getByRole("button", { name }).click();
const next = (page: Page) => gallery(page).getByRole("button", { name: "Next screenshot" });
const previous = (page: Page) => gallery(page).getByRole("button", { name: "Previous screenshot" });
const image = (page: Page) => gallery(page).locator(".project-preview-visual img");
const expand = (page: Page) => gallery(page).getByRole("button", { name: "Enlarge screenshot" });
const viewer = (page: Page) => page.locator(".gallery-dialog");

async function swipe(target: Locator) {
  await target.evaluate(element => {
    const start = new Touch({ identifier: 1, target: element, clientX: 280, clientY: 200 });
    const end = new Touch({ identifier: 1, target: element, clientX: 80, clientY: 200 });
    element.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, touches: [start], changedTouches: [start] }));
    element.dispatchEvent(new TouchEvent("touchend", { bubbles: true, touches: [], changedTouches: [end] }));
  });
}

test.beforeEach(async ({ page }) => {
  await page.route("**/__gallery-fixtures/*.svg", async route => {
    if (route.request().url().endsWith("/Broken.svg")) {
      await route.fulfill({ status: 404, body: "Missing fixture" });
      return;
    }
    await route.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="gray"/></svg>' });
  });
  await page.goto("/projects");
  await expect(page.getByRole("heading", { name: "Selected Projects" })).toBeVisible();
});

test.describe("Desktop gallery", () => {
  test.use({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false });
  test("GALLERY-001: empty gallery displays placeholder", async ({ page }) => {
    await choose(page, "Receipt Scanner");
    await expect(gallery(page).getByText("Project preview", { exact: true })).toBeVisible();
    await expect(expand(page)).toHaveCount(0);
    await expect(next(page)).toHaveCount(0);
  });
  test("GALLERY-002: single screenshot hides navigation", async ({ page }) => {
    await choose(page, "The Dock");
    await expect(image(page)).toHaveAttribute("alt", "Dock");
    await expect.poll(() => image(page).evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await expect(next(page)).toHaveCount(0);
    await expect(previous(page)).toHaveCount(0);
    await expect(expand(page)).toBeVisible();
  });
  test("GALLERY-003: circular navigation", async ({ page }) => {
    await choose(page, "MAJ General Maintenance");
    await expect(image(page)).toHaveAttribute("alt", "Home");
    await previous(page).click();
    await expect(image(page)).toHaveAttribute("alt", "Contact");
    await next(page).click();
    await expect(image(page)).toHaveAttribute("alt", "Home");
    await next(page).click();
    await expect(image(page)).toHaveAttribute("alt", "Services");
  });
  test("GALLERY-004: thumbnail selection", async ({ page }) => {
    await choose(page, "MAJ General Maintenance");
    const thumbnail = gallery(page).getByRole("button", { name: "View screenshot 3: Contact" });
    await thumbnail.click();
    await expect(thumbnail).toHaveAttribute("aria-pressed", "true");
    await expect(image(page)).toHaveAttribute("alt", "Contact");
  });
  test("GALLERY-005: switching projects resets selection", async ({ page }) => {
    await choose(page, "MAJ General Maintenance");
    await next(page).click();
    await expect(image(page)).toHaveAttribute("alt", "Services");
    await choose(page, "The Dock");
    await choose(page, "MAJ General Maintenance");
    await expect(image(page)).toHaveAttribute("alt", "Home");
  });
  test("GALLERY-006: broken image displays fallback", async ({ page }) => {
    await choose(page, "E-Commerce Web Application");
    await expect(gallery(page).getByText("Project preview", { exact: true })).toBeVisible();
    await expect(image(page)).toHaveCount(0);
    await expect(expand(page)).toHaveCount(0);
  });
  test("GALLERY-007: enlarged image opens and restores focus", async ({ page }) => {
    await choose(page, "MAJ General Maintenance");
    await expand(page).click();
    await expect(viewer(page)).toBeVisible();
    await expect(viewer(page).getByRole("img", { name: "Home" })).toBeVisible();
    await viewer(page).getByRole("button", { name: "Close image" }).click();
    await expect(viewer(page)).toHaveCount(0);
    await expect(expand(page)).toBeFocused();
  });
});

test.describe("Compact gallery", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("GALLERY-008: gallery swipe does not switch projects", async ({ page }) => {
    await choose(page, "MAJ General Maintenance");
    await expect(image(page)).toHaveAttribute("alt", "Home");
    await swipe(gallery(page).locator(".project-preview-visual"));
    await expect(image(page)).toHaveAttribute("alt", "Services");
    await expect(page.locator(".project-modal").getByRole("heading", { name: "MAJ General Maintenance", exact: true })).toBeVisible();
    await swipe(page.locator(".project-modal-header"));
    await expect(image(page)).toHaveAttribute("alt", "Dock");
  });
  test("GALLERY-009: Escape dismisses only enlarged image", async ({ page }) => {
    await choose(page, "MAJ General Maintenance");
    await expand(page).click();
    await expect(viewer(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(viewer(page)).toHaveCount(0);
    await expect(page.locator(".project-modal")).toBeVisible();
    await expect(expand(page)).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator(".project-modal")).toHaveCount(0);
  });
});
