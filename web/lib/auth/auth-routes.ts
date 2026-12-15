import { ROUTES } from "@/lib/site-routes";

export const AUTH_CALLBACK_PATH = "/auth/callback";
export const POST_LOGIN_PATH = ROUTES.home;
export const LOGIN_ERROR_PARAM = "error";

export const LOGIN_ERROR_CODES = ["auth_failed", "session_expired"] as const;
export type LoginErrorCode = (typeof LOGIN_ERROR_CODES)[number];

const PUBLIC_PATHS: readonly string[] = [ROUTES.login, ROUTES.countdown, AUTH_CALLBACK_PATH];

export function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.includes(pathname);
}

export function parseLoginErrorCode(value: string | null | undefined): LoginErrorCode | null {
  return LOGIN_ERROR_CODES.find((code) => code === value) ?? null;
}

export function loginUrlWithError(origin: string, code: LoginErrorCode): URL {
  const url = new URL(ROUTES.login, origin);
  url.searchParams.set(LOGIN_ERROR_PARAM, code);
  return url;
}
