import { dismissAgePick, expect, test } from "./fixtures";

test.describe("English only", () => {
  test("home has no language switch and stays English", async ({ page }) => {
    await page.goto("/");
    await dismissAgePick(page);
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("button", { name: /Switch language/ })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "School" })).toBeVisible();
  });

  test("website stays English with no language switch", async ({ page }) => {
    await page.goto("/website");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("button", { name: /Switch language/ })).toHaveCount(0);
    await expect(page.getByText("Participant in the Create AI Agents Championship.")).toBeVisible();
    await expect(page.getByText("Starting with ages 5-12")).toBeVisible();
  });
});
