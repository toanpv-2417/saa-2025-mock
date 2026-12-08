import { expect, test } from "@playwright/test";

const EVENT_START = Date.parse("2025-12-26T18:30:00+07:00");
const MINUTE = 60_000;
const ONE_DAY_FIVE_HOURS_TWENTY_MINUTES = (24 * 60 + 5 * 60 + 20) * MINUTE;
const MID_MINUTE = 30_000;

test.describe("Countdown - Prelaunch page", () => {
  test("shows title and live D/H/M countdown without site chrome", async ({ page }) => {
    await page.clock.install({ time: EVENT_START - ONE_DAY_FIVE_HOURS_TWENTY_MINUTES - MID_MINUTE });
    await page.goto("/countdown");
    await expect(page.getByRole("heading", { name: "Sự kiện sẽ bắt đầu sau" })).toBeVisible();
    await expect(page.getByTestId("countdown-days")).toHaveText("01");
    await expect(page.getByTestId("countdown-hours")).toHaveText("05");
    await expect(page.getByTestId("countdown-minutes")).toHaveText("20");
    for (const label of ["DAYS", "HOURS", "MINUTES"]) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(page.getByRole("banner")).toHaveCount(0);
    await expect(page.getByRole("contentinfo")).toHaveCount(0);

    await page.clock.runFor(MINUTE);
    await expect(page.getByTestId("countdown-minutes")).toHaveText("19");
  });

  test("hours roll over correctly across a day boundary", async ({ page }) => {
    await page.clock.install({ time: EVENT_START - 24 * 60 * MINUTE - MID_MINUTE });
    await page.goto("/countdown");
    await expect(page.getByTestId("countdown-days")).toHaveText("01");
    await expect(page.getByTestId("countdown-hours")).toHaveText("00");
    await page.clock.runFor(MINUTE);
    await expect(page.getByTestId("countdown-days")).toHaveText("00");
    await expect(page.getByTestId("countdown-hours")).toHaveText("23");
    await expect(page.getByTestId("countdown-minutes")).toHaveText("59");
  });

  test("holds 00 once the target time has passed", async ({ page }) => {
    await page.clock.install({ time: EVENT_START + MINUTE });
    await page.goto("/countdown");
    await expect(page.getByTestId("countdown-days")).toHaveText("00");
    await expect(page.getByTestId("countdown-hours")).toHaveText("00");
    await expect(page.getByTestId("countdown-minutes")).toHaveText("00");
  });

  for (const width of [375, 768, 1280]) {
    test(`no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/countdown");
      await expect(page.getByRole("heading", { name: "Sự kiện sẽ bắt đầu sau" })).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(width);
      const timer = await page.getByRole("timer").boundingBox();
      expect(timer?.x).toBeGreaterThanOrEqual(0);
      expect((timer?.x ?? 0) + (timer?.width ?? Infinity)).toBeLessThanOrEqual(width);
    });
  }
});
