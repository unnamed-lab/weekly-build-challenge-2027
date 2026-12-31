import { expect, test } from "@playwright/test";

test.describe("home", () => {
  test("shows the challenge identity, current week panel, and CTAs", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /One real app\. Six days/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Explore the current challenge/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Browse the full schedule/i })).toBeVisible();
    await expect(page.getByText("39", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("13", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "unnamedcodes on X" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /on X @unnamedcodes/i }).first()).toBeVisible();
  });
});

test.describe("challenge directory", () => {
  test("lists 52 challenges and filters combine", async ({ page }) => {
    await page.goto("/challenges");
    await expect(page.getByRole("status")).toContainText("Showing 52 of 52");

    await page.getByLabel("Quarter").selectOption("Q2");
    await expect(page.getByRole("status")).toContainText("Showing 13 of 52");

    await page.getByLabel("Platform").selectOption("Mobile");
    await expect(page.getByRole("status")).toContainText("Showing");

    await page.getByRole("button", { name: /Reset filters/i }).click();
    await expect(page.getByRole("status")).toContainText("Showing 52 of 52");
  });

  test("search narrows results and empty state offers reset", async ({ page }) => {
    await page.goto("/challenges");
    await page.getByLabel("Search title or keywords").fill("escrow");
    await expect(page.getByRole("status")).toContainText("Showing 1 of 52");
    await expect(page.getByRole("link", { name: /Double-Entry Escrow/i })).toBeVisible();

    await page.getByLabel("Search title or keywords").fill("zzz-no-match-xyz");
    await expect(page.getByRole("heading", { name: /No challenges match/i })).toBeVisible();
    await page.getByRole("button", { name: /Clear all filters/i }).click();
    await expect(page.getByRole("status")).toContainText("Showing 52 of 52");
  });
});

test.describe("challenge detail", () => {
  test("renders brief, case study, must-haves, do/don't, and adjacent links", async ({ page }) => {
    await page.goto("/challenges/week-01-hotel-and-accommodation-booking-engine");
    await expect(
      page.getByRole("heading", { name: /Hotel & Accommodation Booking Engine/i }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: /Must-have requirements/i })).toBeVisible();
    await expect(page.getByText(/Date-overlap exclusion queries/i).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: /^Do$/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Don't/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Hyperlocal Dispatch/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Copy challenge summary/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Share this week/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Download PNG/i })).toBeVisible();
  });

  test("unknown slug shows the not-found page", async ({ page }) => {
    const response = await page.goto("/challenges/week-99-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /This week doesn't exist/i })).toBeVisible();
  });
});

test.describe("schedule and static pages", () => {
  test("schedule groups all four quarters", async ({ page }) => {
    await page.goto("/schedule");
    for (const quarter of ["Q1", "Q2", "Q3", "Q4"]) {
      await expect(page.getByRole("heading", { name: new RegExp(quarter) }).first()).toBeVisible();
    }
    await expect(page.getByRole("link", { name: /Capstone/i }).first()).toBeVisible();
  });

  test("standards page shows the rubric weights", async ({ page }) => {
    await page.goto("/standards");
    await expect(page.getByRole("heading", { name: /Engineering standards/i })).toBeVisible();
    await expect(page.getByText("25%", { exact: true }).first()).toBeVisible();
  });

  test("showcase page has an honest empty state and submission CTA", async ({ page }) => {
    await page.goto("/showcase");
    await expect(page.getByRole("heading", { name: /No showcases yet/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Submit via GitHub issue form/i })).toBeVisible();
  });

  test("share hub serves generated week and year card images", async ({ page }) => {
    const weekImage = await page.request.get(
      "/api/share/week-01-hotel-and-accommodation-booking-engine?format=square",
    );
    expect(weekImage.status()).toBe(200);
    expect(weekImage.headers()["content-type"]).toContain("image/png");

    const yearImage = await page.request.get("/api/share/2027?format=landscape");
    expect(yearImage.status()).toBe(200);
    expect(yearImage.headers()["content-type"]).toContain("image/png");

    const unknown = await page.request.get("/api/share/no-such-week");
    expect(unknown.status()).toBe(404);

    await page.goto("/share");
    await expect(page.getByRole("heading", { name: /Week cards for socials/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /full year, one image/i })).toBeVisible();
  });

  test("how-it-works covers Monday through Saturday", async ({ page }) => {
    await page.goto("/how-it-works");
    await expect(page.getByRole("heading", { name: /Monday/i }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: /Saturday/i }).first()).toBeVisible();
  });
});

test.describe("navigation", () => {
  test("theme and mobile navigation icons remain usable", async ({ page }) => {
    // #given
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const themeButton = page.getByRole("button", { name: "Switch to dark theme" });
    const menuButton = page.getByRole("button", { name: "Open navigation menu" });

    // #when
    await expect(themeButton.locator("svg")).toBeVisible();
    await expect(menuButton.locator("svg")).toBeVisible();
    await themeButton.click();
    await menuButton.click();

    // #then
    await expect(page.locator("html")).toHaveClass(/dark/);
    await expect(page.getByRole("button", { name: "Switch to light theme" }).locator("svg")).toBeVisible();
    await expect(page.getByRole("button", { name: "Close navigation menu" }).locator("svg")).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  });

  test("primary nav reaches every public route", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: /navigation menu/i });
    if (await menuButton.isVisible()) {
      await menuButton.click();
    }
    const header = page.locator("header");
    await header.getByRole("link", { name: "Challenges", exact: true }).first().click();
    await expect(page).toHaveURL(/\/challenges$/);
    if (await menuButton.isVisible()) await menuButton.click();
    await header.getByRole("link", { name: "Schedule", exact: true }).first().click();
    await expect(page).toHaveURL(/\/schedule$/);
    if (await menuButton.isVisible()) await menuButton.click();
    await header.getByRole("link", { name: "Showcase", exact: true }).first().click();
    await expect(page).toHaveURL(/\/showcase$/);
  });
});
