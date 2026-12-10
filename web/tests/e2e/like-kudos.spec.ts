import { expect, test, type Page } from "@playwright/test";

const highlightList = (page: Page) => page.getByRole("list", { name: "HIGHLIGHT KUDOS" });
const listHeart = (page: Page) => page.locator("#kudo-1").getByRole("button", { name: /thả tim/ });
const listCount = (page: Page) => page.locator("#kudo-1").getByTestId("kudo-heart-count");

test.describe("Sun* Kudos - Like Kudos", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/sun-kudos");
  });

  test("like updates the count at once and is busy until the mock request settles", async ({ page }) => {
    await listHeart(page).click();
    await expect(listCount(page)).toHaveText("1.001");
    await expect(listHeart(page)).toHaveAttribute("aria-busy", "true");
    await expect(listHeart(page)).toHaveAttribute("aria-busy", "false");
    await expect(listHeart(page)).toHaveAttribute("aria-pressed", "true");
    await expect(listHeart(page)).toBeFocused();
  });

  test("rapid repeated clicks count as a single like", async ({ page }) => {
    await listHeart(page).dblclick();
    await expect(listHeart(page)).toHaveAttribute("aria-busy", "false");
    await expect(listCount(page)).toHaveText("1.001");
    await expect(listHeart(page)).toHaveAttribute("aria-pressed", "true");
  });

  test("unlike from the list restores the count in the highlight card too", async ({ page }) => {
    await listHeart(page).click();
    await expect(listHeart(page)).toHaveAttribute("aria-busy", "false");
    await expect(highlightList(page).getByRole("button", { name: /^Bỏ thả tim/ })).toContainText("1.001");
    await listHeart(page).click();
    await expect(listHeart(page)).toHaveAttribute("aria-busy", "false");
    await expect(listCount(page)).toHaveText("1.000");
    await expect(highlightList(page).getByRole("button", { name: /^Thả tim/ })).toContainText("1.000");
  });

  test("keyboard Space toggles the like", async ({ page }) => {
    await listHeart(page).focus();
    await page.keyboard.press("Space");
    await expect(listCount(page)).toHaveText("1.001");
    await expect(listHeart(page)).toHaveAttribute("aria-busy", "false");
  });

  test("English locale labels the heart button", async ({ page, context }) => {
    await context.addCookies([{ name: "NEXT_LOCALE", value: "en", url: "http://localhost" }]);
    await page.goto("/sun-kudos");
    await expect(page.locator("#kudo-1").getByRole("button", { name: /^Like – 1,000 hearts/ })).toBeVisible();
  });
});
