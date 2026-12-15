import { test, expect } from "@playwright/test";

test.describe("Desktop Home stack exploration", () => {
  test.use({
    viewport: {
      width: 1440,
      height: 900,
    },
    hasTouch: false,
    isMobile: false,
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/home");

    await expect(
      page.getByRole("heading", {
        name: "Mohamed Jalloh",
        exact: true,
      }),
    ).toBeVisible();

    await expect(page.locator(".home-workspace")).toHaveAttribute(
      "data-phase",
      "neutral",
    );
  });

  test("HOME-001: displays the initial neutral state", async ({ page }) => {
    await expect(page.locator(".home-workspace")).toHaveAttribute(
      "data-layout",
      "desktop",
    );

    await expect(
      page.getByRole("button", { name: "Backend", exact: true }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", { name: "Frontend", exact: true }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Reset stack exploration",
      }),
    ).toHaveCount(0);

    await expect(
      page.getByRole("heading", {
        name: "Frontend Technologies",
        exact: true,
      }),
    ).toHaveCount(0);

    await expect(
      page.getByRole("heading", {
        name: "Backend Technologies",
        exact: true,
      }),
    ).toHaveCount(0);
  });

  test("HOME-002: pointer movement does not activate stacks", async ({
    page,
  }) => {
    const workspace = page.locator(".home-workspace");

    const viewport = page.viewportSize();

    if (!viewport) {
      throw new Error("Viewport is unavailable");
    }

    await page.mouse.move(5, viewport.height / 2);

    await expect(workspace).toHaveAttribute("data-stack", "neutral");

    await expect(workspace).toHaveAttribute("data-phase", "neutral");

    await page.mouse.move(viewport.width - 5, viewport.height / 2);

    await expect(workspace).toHaveAttribute("data-stack", "neutral");

    await expect(workspace).toHaveAttribute("data-phase", "neutral");

    await expect(
      page.getByRole("button", {
        name: "Reset stack exploration",
      }),
    ).toHaveCount(0);
  });

  test("HOME-003: clicking Frontend activates the frontend stack", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Frontend", exact: true }).click();

    await expect(page.locator(".home-workspace")).toHaveAttribute(
      "data-phase",
      "stack-active",
    );

    await expect(
      page.getByRole("heading", {
        name: "Frontend Technologies",
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Reset stack exploration",
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Frontend",
        exact: true,
      }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("HOME-004: clicking Backend activates the backend stack", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Backend", exact: true }).click();

    await expect(page.locator(".home-workspace")).toHaveAttribute(
      "data-phase",
      "stack-active",
    );

    await expect(
      page.getByRole("heading", {
        name: "Backend Technologies",
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Reset stack exploration",
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Backend",
        exact: true,
      }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("HOME-005: switching between stacks works correctly", async ({
    page,
  }) => {
    const workspace = page.locator(".home-workspace");

    await page.getByRole("button", { name: "Frontend", exact: true }).click();

    await expect(workspace).toHaveAttribute("data-phase", "stack-active");

    await page.getByRole("button", { name: "Backend", exact: true }).click();

    await expect(
      page.getByRole("heading", {
        name: "Backend Technologies",
        exact: true,
      }),
    ).toBeVisible();

    await expect(workspace).toHaveAttribute("data-phase", "stack-active");

    await expect(
      page.getByRole("heading", {
        name: "Frontend Technologies",
        exact: true,
      }),
    ).toHaveCount(0);

    await page.getByRole("button", { name: "Frontend", exact: true }).click();

    await expect(
      page.getByRole("heading", {
        name: "Frontend Technologies",
        exact: true,
      }),
    ).toBeVisible();

    await expect(workspace).toHaveAttribute("data-phase", "stack-active");

    await expect(
      page.getByRole("heading", {
        name: "Backend Technologies",
        exact: true,
      }),
    ).toHaveCount(0);
  });

  test("HOME-006: Reset returns the workspace to neutral", async ({ page }) => {
    const workspace = page.locator(".home-workspace");

    await page.getByRole("button", { name: "Frontend", exact: true }).click();

    await expect(workspace).toHaveAttribute("data-phase", "stack-active");

    await page
      .getByRole("button", {
        name: "Reset stack exploration",
      })
      .click();

    await expect(workspace).toHaveAttribute("data-phase", "neutral");

    await expect(workspace).toHaveAttribute("data-stack", "neutral");

    await expect(
      page.getByRole("heading", {
        name: "Mohamed Jalloh",
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Reset stack exploration",
      }),
    ).toHaveCount(0);

    await expect(
      page.getByRole("heading", {
        name: "Frontend Technologies",
        exact: true,
      }),
    ).toHaveCount(0);

    await expect(
      page.getByRole("heading", {
        name: "Backend Technologies",
        exact: true,
      }),
    ).toHaveCount(0);
  });

  test("HOME-007: pointer movement does not change an active stack", async ({
    page,
  }) => {
    const workspace = page.locator(".home-workspace");

    await page.getByRole("button", { name: "Frontend", exact: true }).click();

    await expect(workspace).toHaveAttribute("data-phase", "stack-active");

    const viewport = page.viewportSize();

    if (!viewport) {
      throw new Error("Viewport is unavailable");
    }

    await page.mouse.move(5, viewport.height / 2);

    await expect(workspace).toHaveAttribute("data-stack", "frontend");

    await page.mouse.move(viewport.width - 5, viewport.height / 2);

    await expect(workspace).toHaveAttribute("data-stack", "frontend");

    await page.mouse.move(viewport.width / 2, viewport.height / 2);

    await expect(workspace).toHaveAttribute("data-stack", "frontend");

    await expect(
      page.getByRole("heading", {
        name: "Frontend Technologies",
        exact: true,
      }),
    ).toBeVisible();
  });
});

test.describe("Compact Home stack exploration", () => {
  test.use({
    viewport: {
      width: 390,
      height: 844,
    },
    hasTouch: true,
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/home");

    await expect(page.locator(".home-workspace")).toHaveAttribute(
      "data-layout",
      "compact",
    );
  });

  test("HOME-008: compact Home does not display Reset", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Frontend", exact: true }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", { name: "Backend", exact: true }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Reset stack exploration",
      }),
    ).toHaveCount(0);
  });

  test("HOME-009: Frontend opens a technology dialog", async ({ page }) => {
    await page.getByRole("button", { name: "Frontend", exact: true }).click();

    await expect(page.getByRole("dialog")).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Reset stack exploration",
      }),
    ).toHaveCount(0);
  });

  test("HOME-010: Backend opens a technology dialog", async ({ page }) => {
    await page.getByRole("button", { name: "Backend", exact: true }).click();

    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("HOME-011: Escape closes the compact technology dialog", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Frontend", exact: true }).click();

    await expect(page.getByRole("dialog")).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).not.toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: "Mohamed Jalloh",
        exact: true,
      }),
    ).toBeVisible();
  });
});
