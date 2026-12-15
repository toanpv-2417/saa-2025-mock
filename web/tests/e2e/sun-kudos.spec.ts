import { expect, test, type Page } from "@playwright/test";

const highlightList = (page: Page) => page.getByRole("list", { name: "HIGHLIGHT KUDOS" });
const allKudosList = (page: Page) => page.getByRole("list", { name: "ALL KUDOS" });
const highlightSection = (page: Page) => page.getByRole("region", { name: "HIGHLIGHT KUDOS" });

async function chooseFilter(page: Page, filterName: RegExp, option: string) {
  await highlightSection(page).getByRole("button", { name: filterName }).click();
  await page.getByRole("menuitemradio", { name: option, exact: true }).click();
}

test.describe("Sun* Kudos - Live board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/sun-kudos");
  });

  test("renders hero, sections and the Sun* Kudos nav item as current", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1, name: "Hệ thống ghi nhận và cảm ơn" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Tìm kiếm profile Sunner" })).toBeVisible();
    for (const title of ["HIGHLIGHT KUDOS", "SPOTLIGHT BOARD", "ALL KUDOS"]) {
      await expect(page.getByRole("heading", { level: 2, name: title })).toBeVisible();
    }
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Sun* Kudos" })).toHaveAttribute("aria-current", "page");
  });

  test("highlight carousel pages through the top 5 kudos with disabled ends", async ({ page }) => {
    const section = highlightSection(page);
    const prev = section.getByRole("button", { name: "Kudos trước" }).last();
    const next = section.getByRole("button", { name: "Kudos tiếp theo" }).last();
    await expect(section.getByLabel("Kudos 1 trên 5").first()).toBeVisible();
    await expect(prev).toBeDisabled();
    for (let i = 0; i < 4; i++) await next.click();
    await expect(section.getByLabel("Kudos 5 trên 5").first()).toBeVisible();
    await expect(next).toBeDisabled();
    await expect(prev).toBeEnabled();
    await expect(highlightList(page).getByRole("article")).toHaveCount(1);
    await expect(highlightList(page).getByRole("article")).toContainText("Nguyễn Hoàng Linh");
  });

  test("heart toggles count and state, shared between highlight and list", async ({ page }) => {
    const highlightHeart = highlightList(page).getByRole("button", { name: /^Thả tim/ });
    await expect(highlightHeart).toContainText("1.000");
    await highlightHeart.click();
    const liked = highlightList(page).getByRole("button", { name: /^Bỏ thả tim/ });
    await expect(liked).toHaveAttribute("aria-pressed", "true");
    await expect(liked).toContainText("1.001");
    await expect(page.locator("#kudo-1").getByTestId("kudo-heart-count")).toHaveText("1.001");
    await expect(liked).toHaveAttribute("aria-busy", "false");
    await liked.click();
    await expect(highlightList(page).getByRole("button", { name: /^Thả tim/ })).toContainText("1.000");
  });

  test("heart is disabled on a kudo sent by the current user", async ({ page }) => {
    const ownHeart = page.locator("#kudo-2").getByRole("button", { name: /không thể thả tim/ });
    await expect(ownHeart).toBeDisabled();
  });

  test("copy link writes the kudo URL and shows a toast", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await highlightList(page).getByRole("button", { name: "Copy Link" }).click();
    await expect(page.getByRole("status")).toHaveText("Link copied — ready to share!");
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toMatch(/\/sun-kudos#kudo-1$/);
  });

  test("hashtag filter narrows highlight and list and resets paging", async ({ page }) => {
    await highlightSection(page).getByRole("button", { name: "Kudos tiếp theo" }).last().click();
    await chooseFilter(page, /^Hashtag/, "#Wasshoi");
    await expect(highlightSection(page).getByRole("button", { name: "Hashtag: #Wasshoi" })).toBeVisible();
    await expect(highlightSection(page).getByLabel("Kudos 1 trên 2").first()).toBeVisible();
    await expect(allKudosList(page).getByRole("article")).toHaveCount(2);
    await chooseFilter(page, /^Hashtag/, "#Wasshoi");
    await expect(highlightSection(page).getByRole("button", { name: "Hashtag", exact: true })).toBeVisible();
  });

  test("department filter matches the receiver's department", async ({ page }) => {
    await chooseFilter(page, /^Phòng ban/, "OPDC - HRF");
    await expect(allKudosList(page).getByRole("article")).toHaveCount(1);
    await expect(allKudosList(page).getByRole("article")).toContainText("Mai Phương Thúy");
  });

  test("combined filters without matches show the empty state", async ({ page }) => {
    await chooseFilter(page, /^Hashtag/, "#Wasshoi");
    await chooseFilter(page, /^Phòng ban/, "OPDC - HRF");
    await expect(page.getByText("Hiện tại chưa có Kudos nào.")).toHaveCount(2);
  });

  test("clicking a hashtag in a card applies the hashtag filter", async ({ page }) => {
    await page.locator("#kudo-3").getByRole("button", { name: "#Hướng khách hàng" }).click();
    await expect(highlightSection(page).getByRole("button", { name: "Hashtag: #Hướng khách hàng" })).toBeVisible();
    await expect(allKudosList(page).getByRole("article")).toHaveCount(1);
  });

  test("all kudos list loads more on scroll", async ({ page }) => {
    await expect(allKudosList(page).getByRole("article")).toHaveCount(4);
    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    await expect(allKudosList(page).getByRole("article")).toHaveCount(8);
  });

  test("view detail reveals the matching kudo in the list", async ({ page }) => {
    await highlightSection(page).getByRole("button", { name: "Kudos tiếp theo" }).last().click();
    await highlightSection(page).getByRole("button", { name: "Kudos tiếp theo" }).last().click();
    await highlightSection(page).getByRole("button", { name: "Kudos tiếp theo" }).last().click();
    await highlightSection(page).getByRole("button", { name: "Kudos tiếp theo" }).last().click();
    await highlightList(page).getByRole("link", { name: "Xem chi tiết" }).click();
    await expect(page).toHaveURL(/#kudo-5$/);
    await expect(page.locator("#kudo-5")).toBeInViewport();
  });

  test("spotlight shows total, search limit and pan/zoom toggle", async ({ page }) => {
    await expect(page.getByText("388 KUDOS")).toBeVisible();
    const search = page.getByRole("searchbox", { name: "Tìm kiếm" });
    await expect(search).toHaveAttribute("maxlength", "100");
    await search.fill("Hoàng Linh");
    const board = page.getByRole("list", { name: "Bảng Spotlight người nhận Kudos" });
    await expect(board.getByRole("listitem").filter({ hasText: "Nguyễn Hoàng Linh" })).toHaveCount(15);
    const panZoom = page.getByRole("button", { name: "Pan/Zoom" });
    await panZoom.click();
    await expect(panZoom).toHaveAttribute("aria-pressed", "true");
  });

  test("sidebar shows stats, secret box button and gift recipients", async ({ page }) => {
    await expect(page.getByText("Số Kudos bạn nhận được:")).toBeVisible();
    await expect(page.getByRole("button", { name: "Mở Secret Box" })).toBeEnabled();
    const gifts = page.getByRole("region", { name: "10 SUNNER NHẬN QUÀ MỚI NHẤT" });
    await expect(gifts.getByRole("listitem")).toHaveCount(10);
    await expect(gifts.getByText("Nhận được 1 áo phông SAA").first()).toBeVisible();
  });

  for (const width of [375, 768, 1280]) {
    test(`no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/sun-kudos");
      await expect(page.getByRole("heading", { name: "ALL KUDOS" })).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(width);
    });
  }
});
