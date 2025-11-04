import { expect, test } from "@playwright/test";

test.describe("Home UI Tests", () => {
  test("Home page should has navigation links", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText(
      "NestJS and Next.js Playwright Example"
    );
    await expect(page.locator("nav a", { hasText: "Users" })).toBeVisible();
    await expect(page.locator("nav a", { hasText: "Posts" })).toBeVisible();
  });
});
