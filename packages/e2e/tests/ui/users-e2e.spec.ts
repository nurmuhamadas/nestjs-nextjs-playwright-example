import { expect, test } from "@playwright/test";

test.describe("Users UI Endpoint Tests", () => {
  test("Create a new user", async ({ page }) => {
    await page.goto("/users");
    await page.locator('input[placeholder="Name"]').fill("John Doe");
    await page.locator('input[placeholder="Email"]').fill("john@example.com");
    await page.locator('button[type="submit"]').click();

    await expect(
      page.locator("li span", { hasText: "John Doe" }).last()
    ).toBeVisible();
    await expect(
      page.locator("li p", { hasText: "john@example.com" }).last()
    ).toBeVisible();
  });
});
