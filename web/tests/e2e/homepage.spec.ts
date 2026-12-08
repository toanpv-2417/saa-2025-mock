import { expect, test } from "@playwright/test";

const BEFORE_EVENT = new Date("2025-12-20T11:59:30+07:00");
const AFTER_EVENT = new Date("2025-12-27T00:00:00+07:00");

test.describe("Homepage SAA", () => {
  test("header shows logo, nav with About SAA 2025 selected, and controls", async ({ page }) => {
    await page.goto("/");
    const header = page.getByRole("banner");
    await expect(header.getByRole("link", { name: /Sun\* Annual Awards 2025/ })).toBeVisible();
    const nav = header.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "About SAA 2025" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "Award Information" })).not.toHaveAttribute("aria-current", "page");
    await expect(header.getByRole("button", { name: /Thông báo/ })).toBeVisible();
    await expect(header.getByRole("button", { name: /VN/ })).toBeVisible();
    await expect(header.getByRole("button", { name: /Tài khoản/ })).toBeVisible();
  });

  test("countdown shows zero-padded days/hours/minutes before the event", async ({ page }) => {
    await page.clock.install({ time: BEFORE_EVENT });
    await page.goto("/");
    await expect(page.getByText("Coming soon")).toBeVisible();
    await expect(page.getByTestId("countdown-days")).toHaveText("06");
    await expect(page.getByTestId("countdown-hours")).toHaveText("06");
    await expect(page.getByTestId("countdown-minutes")).toHaveText("30");
    await page.clock.runFor(60_000);
    await expect(page.getByTestId("countdown-minutes")).toHaveText("29");
  });

  test("countdown holds 00 and hides Coming soon after the event starts", async ({ page }) => {
    await page.clock.install({ time: AFTER_EVENT });
    await page.goto("/");
    await expect(page.getByTestId("countdown-days")).toHaveText("00");
    await expect(page.getByTestId("countdown-minutes")).toHaveText("00");
    await expect(page.getByText("Coming soon")).toBeHidden();
  });

  test("hero shows event info and CTA buttons navigate", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await expect(main.getByText("26/12/2025")).toBeVisible();
    await expect(main.getByText("Âu Cơ Art Center")).toBeVisible();
    await main.getByRole("link", { name: "ABOUT AWARDS" }).click();
    await expect(page).toHaveURL(/\/awards-information$/);
    await page.goto("/");
    await page.getByRole("main").getByRole("link", { name: "ABOUT KUDOS" }).click();
    await expect(page).toHaveURL(/\/sun-kudos$/);
  });

  test("award grid lists 6 categories linking to awards page with hash", async ({ page }) => {
    await page.goto("/");
    const section = page.getByRole("region", { name: "Hệ thống giải thưởng" });
    for (const name of [
      "Top Talent",
      "Top Project",
      "Top Project Leader",
      "Best Manager",
      "Signature 2025 - Creator",
      "MVP (Most Valuable Person)",
    ]) {
      await expect(section.getByRole("heading", { name, exact: true })).toBeVisible();
    }
    await section.getByRole("link", { name: "Chi tiết Top Talent" }).click();
    await expect(page).toHaveURL(/\/awards-information#top-talent$/);
  });

  test("Root Further content, Kudos block and footer render", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("“A tree with deep roots fears no storm”")).toBeVisible();
    const kudos = page.getByRole("region", { name: "Sun* Kudos" });
    await expect(kudos.getByText("Phong trào ghi nhận")).toBeVisible();
    await expect(kudos.getByRole("link", { name: /Chi tiết/ })).toHaveAttribute("href", "/sun-kudos");
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByText("Bản quyền thuộc về Sun* © 2025")).toBeVisible();
    await expect(footer.getByRole("link", { name: "Tiêu chuẩn chung" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Thao tác nhanh/ })).toBeVisible();
  });

  for (const width of [375, 768, 1280]) {
    test(`no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await expect(page.getByRole("heading", { name: "Hệ thống giải thưởng" })).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(width);
    });
  }
});
