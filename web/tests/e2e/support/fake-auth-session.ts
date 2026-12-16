export const FAKE_AUTH_PORT = 54329;
export const FAKE_SUPABASE_URL = `http://localhost:${FAKE_AUTH_PORT}`;
export const FAKE_PUBLISHABLE_KEY = "e2e-publishable-key";
export const AUTH_COOKIE_NAME = "sb-localhost-auth-token";

export const VALID_AUTH_CODE = "e2e-valid-code";
export const VALID_REFRESH_TOKEN = "e2e-valid-refresh";
export const REVOKED_REFRESH_TOKEN = "e2e-revoked-refresh";

const FAR_FUTURE_SECONDS = 4_102_444_800;

export const FAKE_USER = {
  id: "00000000-0000-4000-8000-000000000001",
  aud: "authenticated",
  role: "authenticated",
  email: "e2e.member@example.com",
  app_metadata: { provider: "google", providers: ["google"] },
  user_metadata: { full_name: "E2E Member", avatar_url: "https://lh3.googleusercontent.com/a/e2e-member=s96-c" },
  created_at: "2026-01-01T00:00:00Z",
};

function base64url(value: string): string {
  return Buffer.from(value).toString("base64url");
}

export function fakeAccessToken(expiresAt: number, userMetadata: object = FAKE_USER.user_metadata): string {
  const header = base64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64url(
    JSON.stringify({
      sub: FAKE_USER.id,
      email: FAKE_USER.email,
      user_metadata: userMetadata,
      role: "authenticated",
      aud: "authenticated",
      exp: expiresAt,
    }),
  );
  return `${header}.${payload}.${base64url("e2e-signature")}`;
}

export const VALID_ACCESS_TOKEN = fakeAccessToken(FAR_FUTURE_SECONDS);
export const UNAVAILABLE_ACCESS_TOKEN = fakeAccessToken(FAR_FUTURE_SECONDS - 1);
export const NO_AVATAR_ACCESS_TOKEN = fakeAccessToken(FAR_FUTURE_SECONDS, { full_name: FAKE_USER.user_metadata.full_name });

export function fakeSession(options: { expiresAt?: number; refreshToken?: string; accessToken?: string } = {}) {
  const expiresAt = options.expiresAt ?? FAR_FUTURE_SECONDS;
  return {
    access_token: options.accessToken ?? fakeAccessToken(expiresAt),
    token_type: "bearer",
    expires_in: 3600,
    expires_at: expiresAt,
    refresh_token: options.refreshToken ?? VALID_REFRESH_TOKEN,
    user: FAKE_USER,
  };
}

export function authCookie(session: ReturnType<typeof fakeSession>) {
  return {
    name: AUTH_COOKIE_NAME,
    value: `base64-${base64url(JSON.stringify(session))}`,
    domain: "localhost",
    path: "/",
    expires: -1,
    httpOnly: false,
    secure: false,
    sameSite: "Lax" as const,
  };
}

export const signedInStorageState = {
  cookies: [authCookie(fakeSession())],
  origins: [],
};

export const signedOutStorageState = { cookies: [], origins: [] };
