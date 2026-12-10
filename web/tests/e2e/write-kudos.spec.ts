import { expect, test, type Locator, type Page } from "@playwright/test";

const OPEN_LABEL = "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?";
const DIALOG_TITLE = "Gửi lời cám ơn và ghi nhận đến đồng đội";
const INCOMPLETE_MESSAGE = "Bạn cần điền đủ Người nhận, Danh hiệu, Lời nhắn gửi và Hashtag để gửi Kudos!";
const PNG_1PX = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

const dialog = (page: Page) => page.getByRole("dialog", { name: DIALOG_TITLE });
const submitButton = (page: Page) => dialog(page).getByRole("button", { name: "Gửi", exact: true });

async function openComposer(page: Page): Promise<Locator> {
  await page.getByRole("button", { name: OPEN_LABEL }).click();
  await expect(dialog(page)).toBeVisible();
  return dialog(page);
}

async function pickRecipient(modal: Locator, query: string, name: string) {
  await modal.getByRole("combobox", { name: "Người nhận" }).fill(query);
  await modal.getByRole("option", { name }).click();
}

async function addHashtag(modal: Locator, tag: string) {
  await modal.getByRole("button", { name: "Thêm Hashtag" }).click();
  await modal.getByRole("option", { name: `#${tag}` }).click();
}

async function fillRequired(modal: Locator) {
  await pickRecipient(modal, "Hoàng Linh", "Nguyễn Hoàng Linh");
  await modal.getByRole("textbox", { name: "Danh hiệu" }).fill("Người truyền động lực");
  await modal.getByRole("textbox", { name: "Lời cảm ơn" }).fill("Cảm ơn Linh đã hỗ trợ team!");
  await addHashtag(modal, "Cống hiến");
}

test.describe("Sun* Kudos - Write Kudos", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/sun-kudos");
  });

  test("opens the composer with every field and a disabled send button", async ({ page }) => {
    const modal = await openComposer(page);
    await expect(modal.getByRole("heading", { name: DIALOG_TITLE })).toBeVisible();
    await expect(modal.getByRole("combobox", { name: "Người nhận" })).toHaveAttribute("placeholder", "Tìm kiếm");
    await expect(modal.getByRole("textbox", { name: "Danh hiệu" })).toBeVisible();
    const toolbar = modal.getByRole("toolbar", { name: "Định dạng văn bản" });
    for (const name of ["In đậm", "In nghiêng", "Gạch ngang", "Danh sách đánh số", "Chèn liên kết", "Trích dẫn"]) {
      await expect(toolbar.getByRole("button", { name })).toBeVisible();
    }
    await expect(modal.getByRole("link", { name: "Tiêu chuẩn cộng đồng" })).toBeVisible();
    await expect(modal.getByText("0/1.000")).toBeVisible();
    await expect(modal.getByRole("checkbox", { name: "Gửi lời cám ơn và ghi nhận ẩn danh" })).not.toBeChecked();
    await expect(modal.getByRole("button", { name: "Hủy" })).toBeEnabled();
    await expect(submitButton(page)).toBeDisabled();
    await expect(modal.getByText(INCOMPLETE_MESSAGE)).toBeHidden();
  });

  test("recipient search filters Sunners and excludes the current user", async ({ page }) => {
    const modal = await openComposer(page);
    const recipient = modal.getByRole("combobox", { name: "Người nhận" });
    await recipient.fill("Xuân");
    await expect(modal.getByRole("option", { name: "Huỳnh Dương Xuân", exact: true })).toBeVisible();
    await expect(modal.getByRole("option", { name: "Huỳnh Dương Xuân Nhật" })).toHaveCount(0);
    await modal.getByRole("option", { name: "Huỳnh Dương Xuân", exact: true }).click();
    await expect(recipient).toHaveValue("Huỳnh Dương Xuân");
  });

  test("send enables only when recipient, title, message and hashtag are filled", async ({ page }) => {
    const modal = await openComposer(page);
    await modal.getByRole("textbox", { name: "Lời cảm ơn" }).fill("Xin chào");
    await expect(modal.getByText("8/1.000")).toBeVisible();
    await expect(modal.getByText(INCOMPLETE_MESSAGE)).toBeVisible();
    await expect(submitButton(page)).toBeDisabled();
    await fillRequired(modal);
    await expect(submitButton(page)).toBeEnabled();
    await expect(modal.getByText(INCOMPLETE_MESSAGE)).toBeHidden();
    await modal.getByRole("button", { name: "Xóa hashtag Cống hiến" }).click();
    await expect(submitButton(page)).toBeDisabled();
  });

  test("message is limited to 1000 characters", async ({ page }) => {
    const modal = await openComposer(page);
    const message = modal.getByRole("textbox", { name: "Lời cảm ơn" });
    await expect(message).toHaveAttribute("maxlength", "1000");
    await message.fill("a".repeat(1000));
    await expect(modal.getByText("1.000/1.000")).toBeVisible();
  });

  test("toolbar wraps the selection with formatting markers", async ({ page }) => {
    const modal = await openComposer(page);
    const message = modal.getByRole("textbox", { name: "Lời cảm ơn" });
    await message.fill("tuyệt vời");
    await message.selectText();
    await modal.getByRole("button", { name: "In đậm" }).click();
    await expect(message).toHaveValue("**tuyệt vời**");
  });

  test("@ mention suggests Sunners and inserts the name", async ({ page }) => {
    const modal = await openComposer(page);
    const message = modal.getByRole("textbox", { name: "Lời cảm ơn" });
    await message.pressSequentially("Cảm ơn @Kiều");
    await modal.getByRole("option", { name: "Lê Kiều Trang" }).click();
    await expect(message).toHaveValue("Cảm ơn @Lê Kiều Trang ");
  });

  test("hashtags allow at most 5 and can be removed", async ({ page }) => {
    const modal = await openComposer(page);
    for (const tag of ["Cống hiến", "Aim High", "Be Agile", "Wasshoi", "Toàn diện"]) await addHashtag(modal, tag);
    await expect(modal.getByRole("list", { name: "Hashtag đã chọn" }).getByRole("listitem")).toHaveCount(5);
    await expect(modal.getByRole("button", { name: "Thêm Hashtag" })).toBeHidden();
    await modal.getByRole("button", { name: "Xóa hashtag Aim High" }).click();
    await expect(modal.getByRole("button", { name: "Thêm Hashtag" })).toBeVisible();
  });

  test("custom hashtag is created with Enter", async ({ page }) => {
    const modal = await openComposer(page);
    await modal.getByRole("button", { name: "Thêm Hashtag" }).click();
    const input = modal.getByRole("combobox", { name: "Tìm hoặc tạo hashtag" });
    await input.fill("BeOptimistic");
    await input.press("Enter");
    await expect(modal.getByRole("button", { name: "Xóa hashtag BeOptimistic" })).toBeVisible();
  });

  test("images can be attached up to 5 and removed", async ({ page }) => {
    const modal = await openComposer(page);
    const files = Array.from({ length: 5 }, (_, i) => ({ name: `photo-${i}.png`, mimeType: "image/png", buffer: PNG_1PX }));
    await modal.getByLabel("Thêm ảnh").setInputFiles(files);
    await expect(modal.getByRole("img", { name: /^Ảnh đính kèm \d$/ })).toHaveCount(5);
    await expect(modal.getByLabel("Thêm ảnh")).toHaveCount(0);
    await modal.getByRole("button", { name: "Xóa ảnh 2" }).click();
    await expect(modal.getByRole("img", { name: /^Ảnh đính kèm \d$/ })).toHaveCount(4);
    await expect(modal.getByLabel("Thêm ảnh")).toHaveCount(1);
  });

  test("anonymous mode requires a nickname", async ({ page }) => {
    const modal = await openComposer(page);
    await fillRequired(modal);
    await modal.getByRole("checkbox", { name: "Gửi lời cám ơn và ghi nhận ẩn danh" }).check();
    const nickname = modal.getByRole("textbox", { name: "Nickname ẩn danh" });
    await expect(nickname).toBeVisible();
    await expect(submitButton(page)).toBeDisabled();
    await nickname.fill("Doraemon");
    await expect(submitButton(page)).toBeEnabled();
  });

  test("cancel and Escape close the composer and discard the draft", async ({ page }) => {
    let modal = await openComposer(page);
    await modal.getByRole("textbox", { name: "Danh hiệu" }).fill("Draft");
    await modal.getByRole("button", { name: "Hủy" }).click();
    await expect(dialog(page)).toBeHidden();
    modal = await openComposer(page);
    await expect(modal.getByRole("textbox", { name: "Danh hiệu" })).toHaveValue("");
    await page.keyboard.press("Escape");
    await expect(dialog(page)).toBeHidden();
    await expect(page.getByRole("button", { name: OPEN_LABEL })).toBeFocused();
  });

  test("submitting adds the kudo to the top of ALL KUDOS and updates the sent count", async ({ page }) => {
    const sentRow = page.getByText("Số Kudos bạn đã gửi:").locator("xpath=..");
    await expect(sentRow).toContainText("25");
    const modal = await openComposer(page);
    await fillRequired(modal);
    await modal.getByLabel("Thêm ảnh").setInputFiles({ name: "team.png", mimeType: "image/png", buffer: PNG_1PX });
    await submitButton(page).click();
    await expect(dialog(page)).toBeHidden();
    await expect(page.getByRole("status")).toHaveText("Gửi Kudos thành công!");
    const first = page.getByRole("list", { name: "ALL KUDOS" }).getByRole("article").first();
    await expect(first).toContainText("Nguyễn Hoàng Linh");
    await expect(first).toContainText("Người truyền động lực");
    await expect(first).toContainText("Cảm ơn Linh đã hỗ trợ team!");
    await expect(first.getByRole("button", { name: "#Cống hiến" })).toBeVisible();
    await expect(first.getByRole("img", { name: "Ảnh đính kèm 1" })).toBeVisible();
    await expect(sentRow).toContainText("26");
  });

  test("anonymous kudo shows the nickname as sender", async ({ page }) => {
    const modal = await openComposer(page);
    await fillRequired(modal);
    await modal.getByRole("checkbox", { name: "Gửi lời cám ơn và ghi nhận ẩn danh" }).check();
    await modal.getByRole("textbox", { name: "Nickname ẩn danh" }).fill("Doraemon");
    await submitButton(page).click();
    const first = page.getByRole("list", { name: "ALL KUDOS" }).getByRole("article").first();
    await expect(first).toContainText("Doraemon");
    await expect(first).not.toContainText("Huỳnh Dương Xuân Nhật");
  });

  test("formatted content renders without raw markers on the card", async ({ page }) => {
    const modal = await openComposer(page);
    await fillRequired(modal);
    await modal.getByRole("textbox", { name: "Lời cảm ơn" }).fill("Rất **tuyệt vời**");
    await submitButton(page).click();
    const first = page.getByRole("list", { name: "ALL KUDOS" }).getByRole("article").first();
    await expect(first.locator("strong")).toHaveText("tuyệt vời");
    await expect(first).not.toContainText("**");
  });

  test("English locale translates the composer", async ({ page, context }) => {
    await context.addCookies([{ name: "NEXT_LOCALE", value: "en", url: "http://localhost" }]);
    await page.goto("/sun-kudos");
    await page.getByRole("button", { name: "Who would you like to thank and recognize today?" }).click();
    const modal = page.getByRole("dialog", { name: "Send thanks and recognition to your teammate" });
    await expect(modal.getByRole("combobox", { name: "Recipient" })).toBeVisible();
    await expect(modal.getByRole("button", { name: "Cancel" })).toBeVisible();
    await expect(modal.getByRole("button", { name: "Send", exact: true })).toBeDisabled();
  });

  for (const width of [375, 768, 1280]) {
    test(`composer fits the viewport at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/sun-kudos");
      const modal = await openComposer(page);
      const box = await modal.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      await submitButton(page).scrollIntoViewIfNeeded();
      await expect(submitButton(page)).toBeInViewport();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(width);
    });
  }
});
