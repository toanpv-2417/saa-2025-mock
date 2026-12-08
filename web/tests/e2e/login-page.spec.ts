import { expect, test } from "@playwright/test";

const SUBTITLE = "Bắt đầu hành trình của bạn cùng SAA 2025.";

test.describe("Login page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("header shows logo and default VN language picker", async ({ page }) => {
    const header = page.getByRole("banner");
    await expect(header.getByRole("img", { name: /Sun\* Annual Awards 2025/ })).toBeVisible();
    await expect(header.getByRole("button", { name: /VN/ })).toBeVisible();
  });

  test("main shows hero content and Google login button", async ({ page }) => {
    const main = page.getByRole("main");
    await expect(main.getByText("ROOT FURTHER")).toBeVisible();
    await expect(main.getByText(SUBTITLE)).toBeVisible();
    await expect(main.getByText("Đăng nhập để khám phá!")).toBeVisible();
    await expect(main.getByRole("button", { name: /LOGIN With Google/i })).toBeVisible();
  });

  test("footer shows copyright", async ({ page }) => {
    await expect(
      page.getByRole("contentinfo").getByText("Bản quyền thuộc về Sun* © 2025"),
    ).toBeVisible();
  });

  test("language switch to EN persists via cookie and reload", async ({ page, context }) => {
    const langButton = page.getByRole("banner").getByRole("button", { name: /VN/ });
    await langButton.click();
    const vn = page.getByRole("menuitem", { name: /VN/ }).or(page.getByRole("option", { name: /VN/ }));
    const en = page.getByRole("menuitem", { name: /EN/ }).or(page.getByRole("option", { name: /EN/ }));
    await expect(vn).toBeVisible();
    await expect(en).toBeVisible();
    await en.click();

    await expect(page.getByRole("banner").getByRole("button", { name: /EN/ })).toBeVisible();
    await expect(page.getByText(SUBTITLE)).toBeHidden();
    const cookies = await context.cookies();
    expect(cookies.find((c) => c.name === "NEXT_LOCALE")?.value).toBe("en");

    await page.reload();
    await expect(page.getByRole("banner").getByRole("button", { name: /EN/ })).toBeVisible();
  });

  test("mock Google login shows loading then navigates to /todo", async ({ page }) => {
    const button = page.getByRole("button", { name: /LOGIN With Google/i });
    await button.click();
    await expect(async () => {
      const disabled = await button.isDisabled();
      const busy = (await button.getAttribute("aria-busy")) === "true";
      expect(disabled || busy).toBe(true);
    }).toPass({ timeout: 2000 });
    await expect(page).toHaveURL(/\/todo$/, { timeout: 5000 });
  });

  test("mobile 375x812 has no horizontal scroll", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/login");
    await expect(page.getByRole("button", { name: /LOGIN With Google/i })).toBeVisible();
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(375);
  });
});
