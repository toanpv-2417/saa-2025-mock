import { expect, test } from "@playwright/test";

const AWARDS = [
  { slug: "top-talent", name: "Top Talent", quantity: "10", value: "7.000.000 VNĐ" },
  { slug: "top-project", name: "Top Project", quantity: "02", value: "15.000.000 VNĐ" },
  { slug: "top-project-leader", name: "Top Project Leader", quantity: "03", value: "7.000.000 VNĐ" },
  { slug: "best-manager", name: "Best Manager", quantity: "01", value: "10.000.000 VNĐ" },
  { slug: "signature-2025-creator", name: "Signature 2025 - Creator", quantity: "01", value: "5.000.000 VNĐ" },
  { slug: "mvp", name: "MVP (Most Valuable Person)", quantity: "01", value: "15.000.000 VNĐ" },
];

test.describe("Awards Information (Hệ thống giải)", () => {
  test("title and header state with Award Information selected", async ({ page }) => {
    await page.goto("/awards-information");
    await expect(page.getByRole("heading", { level: 2, name: "Hệ thống giải thưởng SAA 2025" })).toBeVisible();
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Award Information" })).toHaveAttribute("aria-current", "page");
  });

  test("each award card shows title, quantity and prize value", async ({ page }) => {
    await page.goto("/awards-information");
    for (const award of AWARDS) {
      const card = page.locator(`#${award.slug}`);
      await expect(card.getByRole("heading", { name: award.name, exact: true })).toBeVisible();
      await expect(card.getByTestId("award-quantity")).toHaveText(award.quantity);
      await expect(card.getByText(award.value, { exact: true }).first()).toBeVisible();
    }
    await expect(page.locator("#signature-2025-creator").getByText("8.000.000 VNĐ", { exact: true })).toBeVisible();
  });

  test("category nav click scrolls to card, sets active state and hash", async ({ page }) => {
    await page.goto("/awards-information");
    const categoryNav = page.getByRole("navigation", { name: "Hạng mục giải thưởng" });
    await expect(categoryNav.getByRole("link", { name: "Top Talent" })).toHaveAttribute("aria-current", "true");
    await categoryNav.getByRole("link", { name: "MVP" }).click();
    await expect(page).toHaveURL(/#mvp$/);
    await expect(categoryNav.getByRole("link", { name: "MVP" })).toHaveAttribute("aria-current", "true");
    await expect(categoryNav.getByRole("link", { name: "Top Talent" })).not.toHaveAttribute("aria-current", "true");
    await expect(page.locator("#mvp")).toBeInViewport();
  });

  test("deep link from homepage hash activates the matching category", async ({ page }) => {
    await page.goto("/awards-information#best-manager");
    const categoryNav = page.getByRole("navigation", { name: "Hạng mục giải thưởng" });
    await expect(categoryNav.getByRole("link", { name: "Best Manager" })).toHaveAttribute("aria-current", "true");
    await expect(page.locator("#best-manager")).toBeInViewport();
  });

  test("Kudos block links to Sun* Kudos", async ({ page }) => {
    await page.goto("/awards-information");
    const kudos = page.getByRole("region", { name: "Sun* Kudos" });
    await expect(kudos.getByRole("link", { name: /Chi tiết/ })).toHaveAttribute("href", "/sun-kudos");
  });

  for (const width of [375, 768, 1280]) {
    test(`no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/awards-information");
      await expect(page.locator("#top-talent")).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(width);
    });
  }
});
