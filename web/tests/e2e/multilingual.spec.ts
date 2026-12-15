import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { AUTH_COOKIE_NAME } from "./support/fake-auth-session";

async function useLocale(context: BrowserContext, locale: "vn" | "en") {
  await context.addCookies([{ name: "NEXT_LOCALE", value: locale, url: "http://localhost" }]);
}

const languageButton = (page: Page, code: "VN" | "EN") =>
  page.getByRole("banner").getByRole("button", { name: new RegExp(code) });

test.describe("Multilingual (VN / EN)", () => {
  test("defaults to Vietnamese with html lang vi", async ({ page }) => {
    await page.goto("/sun-kudos");
    await expect(languageButton(page, "VN")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");
    await expect(page.getByRole("heading", { level: 1, name: "Hệ thống ghi nhận và cảm ơn" })).toBeVisible();
  });

  test("dropdown marks the current language and closes on selecting it", async ({ page }) => {
    await page.goto("/sun-kudos");
    await languageButton(page, "VN").click();
    const menu = page.getByRole("menu", { name: "Ngôn ngữ" });
    await expect(menu.getByRole("menuitem", { name: /VN/ })).toHaveAttribute("aria-current", "true");
    await expect(menu.getByRole("menuitem", { name: /EN/ })).not.toHaveAttribute("aria-current", "true");
    await menu.getByRole("menuitem", { name: /VN/ }).click();
    await expect(menu).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name: "Hệ thống ghi nhận và cảm ơn" })).toBeVisible();
  });

  test("Escape closes the language menu", async ({ page }) => {
    await page.goto("/sun-kudos");
    await languageButton(page, "VN").click();
    await expect(page.getByRole("menu", { name: "Ngôn ngữ" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu", { name: "Ngôn ngữ" })).toBeHidden();
  });

  test("switching to EN translates the Kudos page and persists the cookie", async ({ page, context }) => {
    await page.goto("/sun-kudos");
    await languageButton(page, "VN").click();
    await page.getByRole("menuitem", { name: /EN/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Recognition and appreciation system" })).toBeVisible();
    await expect(languageButton(page, "EN")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("button", { name: "Department" })).toBeVisible();
    await expect(page.getByText("Kudos you received:")).toBeVisible();
    await expect(page.getByRole("button", { name: "Open Secret Box" })).toBeVisible();
    await expect(page.getByRole("list", { name: "HIGHLIGHT KUDOS" }).getByRole("button", { name: /^Like/ })).toContainText("1,000");
    const cookies = await context.cookies();
    expect(cookies.find((cookie) => cookie.name === "NEXT_LOCALE")?.value).toBe("en");
    await page.reload();
    await expect(page.getByRole("heading", { level: 1, name: "Recognition and appreciation system" })).toBeVisible();
  });

  test("EN applies across homepage, awards, standards, countdown and login", async ({ page, context }) => {
    await useLocale(context, "en");
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Award system" })).toBeVisible();
    await expect(page.getByText("(English proverb)")).toBeVisible();
    await expect(page.getByText("WHAT'S NEW IN SAA 2025")).toBeVisible();
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "General standards" })).toBeVisible();
    await page.getByRole("banner").getByRole("button", { name: "Notifications" }).click();
    await expect(page.getByText("You just received a thank-you message on Sun* Kudos.")).toBeVisible();

    await page.goto("/awards-information");
    await expect(page.getByRole("heading", { name: "SAA 2025 award system" })).toBeVisible();
    await expect(page.getByText("Individuals").first()).toBeVisible();
    await expect(page.getByText("for the team award")).toBeVisible();

    await page.goto("/standards");
    await expect(page.getByRole("heading", { level: 1, name: "General standards" })).toBeVisible();

    await page.goto("/countdown");
    await expect(page.getByRole("heading", { name: "Event starts in" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await context.clearCookies({ name: AUTH_COOKIE_NAME });
    await page.goto("/login");
    await expect(page.getByText("Start your journey with SAA 2025.")).toBeVisible();
  });

  test("switching back to VN restores Vietnamese content", async ({ page, context }) => {
    await useLocale(context, "en");
    await page.goto("/awards-information");
    await languageButton(page, "EN").click();
    await page.getByRole("menuitem", { name: /VN/ }).click();
    await expect(page.getByRole("heading", { name: "Hệ thống giải thưởng SAA 2025" })).toBeVisible();
    await expect(page.getByText("cho giải tập thể")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  });
});
