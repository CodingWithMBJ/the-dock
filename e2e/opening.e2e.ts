import { expect, test, type Page } from "@playwright/test";

const phase = (page: Page) => page.locator("[data-opening-phase]");
const bubble = (page: Page) => page.locator(".opening-trigger");
const themeButton = (page: Page) => page.locator(".dock-theme-button");
const theme = (page: Page) => page.locator("html");

async function waitForIntro(page: Page) {
  await page.goto("/");
  await expect(phase(page)).toHaveAttribute("data-opening-phase", "waiting");
}

async function hold(page: Page, selector: string, duration: number) {
  const control = page.locator(selector);
  await control.scrollIntoViewIfNeeded();
  const bounds = await control.boundingBox();
  if (!bounds) throw new Error("Hold control is not visible");
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  try {
    // Real elapsed time is part of the gesture contract.
    await page.waitForTimeout(duration);
  } finally {
    await page.mouse.up();
  }
}

test("short intro tap changes theme without unlocking and persists", async ({
  page,
}) => {
  await waitForIntro(page);
  const before = await theme(page).getAttribute("data-theme");
  const after = before === "dark" ? "light" : "dark";
  await bubble(page).click();
  await expect(theme(page)).toHaveAttribute("data-theme", after);
  await expect(phase(page)).toHaveAttribute("data-opening-phase", "waiting");
  await page.reload();
  await expect(theme(page)).toHaveAttribute("data-theme", after);
});

test("three-second unlock and five-second return preserve theme", async ({
  page,
}) => {
  await waitForIntro(page);
  const before = (await theme(page).getAttribute("data-theme")) ?? "dark";
  await hold(page, ".opening-trigger", 3200);
  await expect(phase(page)).toHaveAttribute("data-opening-phase", "complete");
  await expect(theme(page)).toHaveAttribute("data-theme", before);
  await hold(page, ".dock-theme-button", 5200);
  await expect(phase(page)).toHaveAttribute("data-opening-phase", "waiting");
  await expect(theme(page)).toHaveAttribute("data-theme", before);
});

test("pointer movement cancels intro hold", async ({ page }) => {
  await waitForIntro(page);
  const before = (await theme(page).getAttribute("data-theme")) ?? "dark";
  const bounds = await bubble(page).boundingBox();
  if (!bounds) throw new Error("Intro bubble is not visible");
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  try {
    await page.mouse.move(
      bounds.x + bounds.width / 2 + 30,
      bounds.y + bounds.height / 2,
    );
    await page.waitForTimeout(3200);
  } finally {
    await page.mouse.up();
  }
  await expect(phase(page)).toHaveAttribute("data-opening-phase", "waiting");
  await expect(theme(page)).toHaveAttribute("data-theme", before);
});

test("keyboard alternative unlocks and restores dock focus", async ({
  page,
}) => {
  await waitForIntro(page);
  await expect(bubble(page)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Unlock profile", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(phase(page)).toHaveAttribute("data-opening-phase", "complete");
  await expect(themeButton(page)).toBeFocused();
});

test("direct blog URL bypasses intro and keeps journal covered", async ({
  page,
}) => {
  await page.goto("/blog");

  await expect(
    page.getByRole("heading", { name: "Coming Soon" }),
  ).toBeVisible();

  await expect(page.locator(".blog-workspace-content")).toHaveAttribute(
    "inert",
    "",
  );

  const aboutButton = page.getByRole("button", {
    name: "About",
    exact: true,
  });

  const bounds = await aboutButton.boundingBox();

  if (!bounds) {
    throw new Error("About button is not visible");
  }

  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );

  await aboutButton.click();

  await expect(page).toHaveURL(/\/about$/);
});

test("reduced motion supports immediate keyboard unlock", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await waitForIntro(page);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(phase(page)).toHaveAttribute("data-opening-phase", "complete");
});
