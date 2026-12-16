import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import {
  AUTH_COOKIE_NAME,
  authCookie,
  fakeSession,
  FAKE_SUPABASE_URL,
  FAKE_USER,
  NO_AVATAR_ACCESS_TOKEN,
  REVOKED_REFRESH_TOKEN,
  UNAVAILABLE_ACCESS_TOKEN,
  signedOutStorageState,
} from "./support/fake-auth-session";

const LOGIN_ERROR_VN = "Đăng nhập không thành công. Vui lòng thử lại.";
const SESSION_EXPIRED_VN = "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
const loginButtonName = /LOGIN With Google/i;

function loginAlert(page: Page) {
  return page.getByRole("main").getByRole("alert");
}

async function authCookieValue(context: BrowserContext) {
  return (await context.cookies()).find((cookie) => cookie.name === AUTH_COOKIE_NAME)?.value;
}

test.describe("signed out", () => {
  test.use({ storageState: signedOutStorageState });

  for (const path of ["/", "/awards-information", "/sun-kudos", "/standards"]) {
    test(`protected ${path} redirects to /login without an error`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login$/);
      await expect(loginAlert(page)).toHaveCount(0);
    });
  }

  test("countdown stays public", async ({ page }) => {
    await page.goto("/countdown");
    await expect(page).toHaveURL(/\/countdown$/);
  });

  test("Google login shows loading, then lands on the homepage with a session cookie", async ({ page, context }) => {
    await page.goto("/login");
    let markBusy: (state: string) => void = () => {};
    const busyReported = new Promise<string>((resolve) => (markBusy = resolve));
    await page.exposeFunction("reportLoginBusy", (state: string) => markBusy(state));
    await page.evaluate(() => {
      const button = document.querySelector("main button");
      if (!button) return;
      new MutationObserver(() => {
        if (button.hasAttribute("disabled") && button.getAttribute("aria-busy") === "true") {
          (window as unknown as { reportLoginBusy: (state: string) => void }).reportLoginBusy("busy");
        }
      }).observe(button, { attributes: true });
    });

    await page.getByRole("button", { name: loginButtonName }).click();
    expect(await busyReported).toBe("busy");

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { name: "Hệ thống giải thưởng" })).toBeVisible();
    expect(await authCookieValue(context)).toBeTruthy();
  });

  test("cancelling at Google returns to /login with the spec error message", async ({ page }) => {
    await page.goto("/login");
    await page.route(`${FAKE_SUPABASE_URL}/auth/v1/authorize**`, (route) =>
      route.fulfill({
        status: 302,
        headers: { location: `${new URL(page.url()).origin}/auth/callback?error=access_denied` },
      }),
    );
    await page.getByRole("button", { name: loginButtonName }).click();
    await expect(page).toHaveURL(/\/login\?error=auth_failed$/);
    await expect(loginAlert(page)).toHaveText(LOGIN_ERROR_VN);
    await expect(page.getByRole("button", { name: loginButtonName })).toBeEnabled();
  });

  test("callback with an invalid code fails without creating a session", async ({ page, context }) => {
    await page.goto("/auth/callback?code=forged-code");
    await expect(page).toHaveURL(/\/login\?error=auth_failed$/);
    await expect(loginAlert(page)).toHaveText(LOGIN_ERROR_VN);
    expect(await authCookieValue(context)).toBeFalsy();
  });

  test("unknown error codes in the URL are ignored", async ({ page }) => {
    await page.goto("/login?error=<script>");
    await expect(loginAlert(page)).toHaveCount(0);
  });

  test("login error message follows the EN locale", async ({ page, context }) => {
    await context.addCookies([{ name: "NEXT_LOCALE", value: "en", url: "http://localhost" }]);
    await page.goto("/login?error=auth_failed");
    await expect(loginAlert(page)).toHaveText("Login failed. Please try again.");
  });
});

test.describe("session expiry", () => {
  test.use({ storageState: signedOutStorageState });

  test("expired session whose refresh fails is sent to /login with an expiry message", async ({ page, context }) => {
    const expired = fakeSession({ expiresAt: Math.floor(Date.now() / 1000) - 60, refreshToken: REVOKED_REFRESH_TOKEN });
    await context.addCookies([authCookie(expired)]);
    await page.goto("/sun-kudos");
    await expect(page).toHaveURL(/\/login\?error=session_expired$/);
    await expect(loginAlert(page)).toHaveText(SESSION_EXPIRED_VN);
    expect(await authCookieValue(context)).toBeFalsy();
  });

  test("session with a token the server rejects is treated as expired", async ({ page, context }) => {
    await context.addCookies([authCookie(fakeSession({ accessToken: "forged.token.value" }))]);
    await page.goto("/");
    await expect(page).toHaveURL(/\/login\?error=session_expired$/);
    expect(await authCookieValue(context)).toBeFalsy();
  });
});

test.describe("auth service outage", () => {
  test.use({ storageState: signedOutStorageState });

  test("a temporary Supabase failure keeps the session instead of logging out", async ({ page, context }) => {
    await context.addCookies([authCookie(fakeSession({ accessToken: UNAVAILABLE_ACCESS_TOKEN }))]);
    const response = await page.goto("/sun-kudos");
    expect(response?.status()).toBe(503);
    expect(page.url()).toMatch(/\/sun-kudos$/);
    expect(await authCookieValue(context)).toBeTruthy();
  });
});

test.describe("signed in", () => {
  test("/todo no longer exists", async ({ page }) => {
    const response = await page.goto("/todo");
    expect(response?.status()).toBe(404);
  });

  test("visiting /login redirects to the homepage", async ({ page }) => {
    await page.goto("/login");
    await expect(page).toHaveURL(/\/$/);
  });

  test("header shows the Google name and avatar of the signed-in user", async ({ page }) => {
    await page.route(FAKE_USER.user_metadata.avatar_url, (route) =>
      route.fulfill({ path: "public/assets/kudos/avatars/avatar-1.png", contentType: "image/png" }),
    );
    await page.goto("/");
    const accountButton = page.getByRole("banner").getByRole("button", { name: "Tài khoản" });
    const avatar = accountButton.getByRole("img", { name: FAKE_USER.user_metadata.full_name });
    await expect(avatar).toHaveAttribute("src", FAKE_USER.user_metadata.avatar_url);
    await expect(avatar).toHaveJSProperty("complete", true);
    expect(await avatar.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

    await accountButton.click();
    const menu = page.getByRole("menu", { name: "Tài khoản" });
    await expect(menu.getByText(FAKE_USER.user_metadata.full_name)).toBeVisible();
    await expect(menu.getByText(FAKE_USER.email)).toBeVisible();
  });

  test("header falls back to the user icon when the account has no avatar", async ({ page, context }) => {
    await context.clearCookies();
    await context.addCookies([authCookie(fakeSession({ accessToken: NO_AVATAR_ACCESS_TOKEN }))]);
    await page.goto("/");
    const accountButton = page.getByRole("banner").getByRole("button", { name: "Tài khoản" });
    await expect(accountButton.getByRole("img")).toHaveCount(0);
    await accountButton.click();
    await expect(page.getByRole("menu", { name: "Tài khoản" }).getByText(FAKE_USER.user_metadata.full_name)).toBeVisible();
  });

  test("sign out clears the session and protects pages again", async ({ page, context }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("button", { name: "Tài khoản" }).click();
    await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
    await expect(page).toHaveURL(/\/login$/);
    expect(await authCookieValue(context)).toBeFalsy();

    await page.goto("/sun-kudos");
    await expect(page).toHaveURL(/\/login$/);
  });
});
