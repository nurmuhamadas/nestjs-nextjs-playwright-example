import { expect, test } from "@playwright/test";

test.describe("Posts UI Endpoint Tests", () => {
  test("Create a new post", async ({ page }) => {
    await page.goto("/posts");
    await page.locator('input[placeholder="Title"]').fill("Post Title");
    await page.locator('textarea[placeholder="Content"]').fill("Post Content");
    await page.locator('button[type="submit"]').click();

    await expect(
      page.locator("li span", { hasText: "Post Title" }).last()
    ).toBeVisible();
    await expect(
      page.locator("li p", { hasText: "Post Content" }).last()
    ).toBeVisible();
  });
});
