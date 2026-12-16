import { expect, test, type Page } from "@playwright/test";

const firstProject = "FinSight";
const secondProject = "MAJ General Maintenance";

const workspace = (page: Page) => page.locator(".projects-workspace");

const selector = (page: Page) => page.locator(".project-selector");

const card = (page: Page) => page.locator(".case-study-card");

const scene = (page: Page) => page.locator(".case-study-scene");

const dialog = (page: Page) => page.getByRole("dialog");

const projectOption = (page: Page, name: string) =>
  selector(page).getByRole("button", { name });

const toggle = (page: Page) =>
  page.getByRole("button", {
    name: "Toggle case study view",
  });

async function openProject(page: Page, name = firstProject) {
  await projectOption(page, name).click();
  await expect(dialog(page)).toBeVisible();
}

test.describe("Desktop Projects", () => {
  test.use({
    viewport: {
      width: 1440,
      height: 900,
    },
    hasTouch: false,
    isMobile: false,
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/projects");

    await expect(workspace(page)).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: "Selected Projects",
      }),
    ).toBeVisible();
  });

  test("PROJECT-001: displays the showcase on the left", async ({ page }) => {
    const showcase = page.locator(".case-study-workspace");

    await expect(showcase).toBeVisible();
    await expect(selector(page)).toBeVisible();

    await expect(
      showcase.getByRole("heading", {
        name: firstProject,
        exact: true,
      }),
    ).toBeVisible();

    await expect
      .poll(async () => {
        const left = await showcase.boundingBox();
        const right = await selector(page).boundingBox();

        return Boolean(left && right && left.x + left.width <= right.x);
      })
      .toBe(true);

    await expect(dialog(page)).toHaveCount(0);
  });

  test("PROJECT-002: selecting a project updates the showcase", async ({
    page,
  }) => {
    await projectOption(page, secondProject).click();

    await expect(
      page.locator(".case-study-front").getByRole("heading", {
        name: secondProject,
        exact: true,
      }),
    ).toBeVisible();

    await expect(projectOption(page, secondProject)).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await expect(projectOption(page, firstProject)).toHaveAttribute(
      "aria-pressed",
      "false",
    );

    await expect(card(page)).toHaveAttribute("data-flipped", "false");
  });

  test("PROJECT-003: case study flips vertically", async ({ page }) => {
    await toggle(page).click();

    await expect(card(page)).toHaveAttribute("data-flipped", "true");

    await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");

    await expect(page.locator(".case-study-front")).toHaveAttribute(
      "aria-hidden",
      "true",
    );

    await expect(page.locator(".case-study-back")).toHaveAttribute(
      "aria-hidden",
      "false",
    );

    await expect(
      page.getByRole("heading", {
        name: "Architecture",
        exact: true,
      }),
    ).toBeVisible();

    // A completed rotateX(180deg) keeps X unchanged
    // and reverses the Y and Z axes.
    await expect
      .poll(async () => {
        return card(page).evaluate((element) => {
          const matrix = new DOMMatrix(getComputedStyle(element).transform);

          return (
            Math.abs(matrix.m11 - 1) < 0.01 &&
            Math.abs(matrix.m22 + 1) < 0.01 &&
            Math.abs(matrix.m33 + 1) < 0.01 &&
            Math.abs(matrix.m23) < 0.01 &&
            Math.abs(matrix.m32) < 0.01
          );
        });
      })
      .toBe(true);
  });

  test("PROJECT-004: flipping preserves the scene dimensions", async ({
    page,
  }) => {
    await toggle(page).scrollIntoViewIfNeeded();

    // Wait for font layout and entrance animations before measuring.
    await page.evaluate(() => document.fonts.ready.then(() => undefined));

    await expect
      .poll(() => scene(page).evaluate((element) => {
        for (let current: Element | null = element; current; current = current.parentElement) {
          if (current.getAnimations().some((animation) =>
            Number.isFinite(animation.effect?.getComputedTiming().endTime) &&
            (animation.playState === "running" || animation.pending)
          )) return false;
        }
        return true;
      }))
      .toBe(true);

    const before = await scene(page).boundingBox();

    if (!before) {
      throw new Error("Case study scene is unavailable");
    }

    await toggle(page).click();

    await expect(card(page)).toHaveAttribute("data-flipped", "true");

    await expect
      .poll(async () => {
        return card(page).evaluate((element) =>
          element
            .getAnimations()
            .every((animation) => animation.playState !== "running"),
        );
      })
      .toBe(true);

    const after = await scene(page).boundingBox();

    if (!after) {
      throw new Error("Case study scene disappeared");
    }

    expect(Math.abs(after.width - before.width)).toBeLessThanOrEqual(2);

    expect(Math.abs(after.height - before.height)).toBeLessThanOrEqual(2);

    expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(2);

    expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(2);

    await toggle(page).click();

    await expect(card(page)).toHaveAttribute("data-flipped", "false");
  });
});

test.describe("Compact Projects", () => {
  test.use({
    viewport: {
      width: 390,
      height: 844,
    },
    hasTouch: true,
    isMobile: true,
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/projects");

    await expect(
      page.getByRole("heading", {
        name: "Selected Projects",
      }),
    ).toBeVisible();
  });

  test("PROJECT-005: selecting a project opens a modal", async ({ page }) => {
    await expect(card(page)).toHaveCount(0);

    await openProject(page);

    await expect(
      dialog(page).getByRole("heading", {
        name: firstProject,
        exact: true,
      }),
    ).toBeVisible();

    await expect(
      dialog(page).getByRole("button", {
        name: "Close",
        exact: true,
      }),
    ).toBeFocused();
  });

  test("PROJECT-006: Next and Previous switch projects", async ({ page }) => {
    await openProject(page);

    await dialog(page)
      .getByRole("button", {
        name: "Next",
        exact: true,
      })
      .click();

    await expect(
      dialog(page).getByRole("heading", {
        name: secondProject,
        exact: true,
      }),
    ).toBeVisible();

    await dialog(page)
      .getByRole("button", {
        name: "Previous",
        exact: true,
      })
      .click();

    await expect(
      dialog(page).getByRole("heading", {
        name: firstProject,
        exact: true,
      }),
    ).toBeVisible();
  });

  test("PROJECT-007: horizontal touch gestures switch projects", async ({
    page,
  }) => {
    await openProject(page);

    async function swipe(startX: number, endX: number) {
      await dialog(page).evaluate(
        (element, coordinates) => {
          const createTouch = (x: number) =>
            new Touch({
              identifier: 1,
              target: element,
              clientX: x,
              clientY: 300,
            });

          const start = createTouch(coordinates.startX);

          const end = createTouch(coordinates.endX);

          element.dispatchEvent(
            new TouchEvent("touchstart", {
              bubbles: true,
              touches: [start],
              changedTouches: [start],
            }),
          );

          element.dispatchEvent(
            new TouchEvent("touchend", {
              bubbles: true,
              touches: [],
              changedTouches: [end],
            }),
          );
        },
        { startX, endX },
      );
    }

    await swipe(300, 100);

    await expect(
      dialog(page).getByRole("heading", {
        name: secondProject,
        exact: true,
      }),
    ).toBeVisible();

    await swipe(100, 300);

    await expect(
      dialog(page).getByRole("heading", {
        name: firstProject,
        exact: true,
      }),
    ).toBeVisible();
  });

  test("PROJECT-008: case study opens and returns to preview", async ({
    page,
  }) => {
    await openProject(page);

    await toggle(page).click();

    await expect(
      dialog(page).getByRole("heading", {
        name: "Objective",
        exact: true,
      }),
    ).toBeVisible();

    await expect(dialog(page).locator(".case-study-front")).toBeHidden();

    await toggle(page).click();

    await expect(dialog(page).locator(".case-study-back")).toBeHidden();

    await expect(
      dialog(page).getByRole("heading", {
        name: firstProject,
        exact: true,
      }),
    ).toBeVisible();
  });

  test("PROJECT-009: Escape closes the project modal", async ({ page }) => {
    await openProject(page);

    await page.keyboard.press("Escape");

    await expect(dialog(page)).toHaveCount(0);

    await expect(page).toHaveURL(/\/projects$/);

    await expect(
      page.getByRole("heading", {
        name: "Selected Projects",
      }),
    ).toBeVisible();
  });

  test("PROJECT-010: closing restores focus and scroll position", async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 390,
      height: 500,
    });

    const option = projectOption(page, "Receipt Scanner");

    await option.scrollIntoViewIfNeeded();
    await option.focus();

    const before = await page.evaluate(() => window.scrollY);

    expect(before).toBeGreaterThan(0);

    const previousOverflow = await page.evaluate(
      () => document.documentElement.style.overflow,
    );

    await option.press("Enter");

    await expect(dialog(page)).toBeVisible();

    await expect
      .poll(() => page.evaluate(() => document.documentElement.style.overflow))
      .toBe("hidden");

    await dialog(page)
      .getByRole("button", {
        name: "Close",
        exact: true,
      })
      .click();

    await expect(dialog(page)).toHaveCount(0);
    await expect(option).toBeFocused();

    await expect
      .poll(async () => {
        const after = await page.evaluate(() => window.scrollY);

        return Math.abs(after - before);
      })
      .toBeLessThanOrEqual(2);

    await expect
      .poll(() => page.evaluate(() => document.documentElement.style.overflow))
      .toBe(previousOverflow);
  });

  test("PROJECT-011: compact Projects uses document scrolling", async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 390,
      height: 500,
    });

    await expect(workspace(page)).toHaveCSS("max-height", "none");

    await expect(workspace(page)).toHaveCSS("overflow-y", "visible");

    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollHeight > window.innerHeight,
        ),
      )
      .toBe(true);

    await page.evaluate(() => {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "instant",
      });
    });

    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(0);

    await expect
      .poll(() => workspace(page).evaluate((element) => element.scrollTop))
      .toBe(0);

    await expect(page.locator(".dock-position")).toHaveCSS("position", "fixed");
  });
});
