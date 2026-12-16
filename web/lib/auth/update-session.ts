import { createServerClient } from "@supabase/ssr";
import { isAuthRetryableFetchError, type AuthError } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { ROUTES } from "@/lib/site-routes";
import { getSupabaseEnv } from "@/lib/supabase/supabase-env";
import { isPublicPath, loginUrlWithError, POST_LOGIN_PATH } from "./auth-routes";

const AUTH_COOKIE_PATTERN = /^sb-.+-auth-token(\.\d+)?$/;

function isAuthServiceUnavailable(error: AuthError | null): boolean {
  return Boolean(error) && (isAuthRetryableFetchError(error) || (error?.status ?? 0) >= 500);
}

function authCookieNames(request: NextRequest): string[] {
  return request.cookies
    .getAll()
    .map((cookie) => cookie.name)
    .filter((name) => AUTH_COOKIE_PATTERN.test(name));
}

function redirectKeepingCookies(url: URL, from: NextResponse, cacheHeaders: Record<string, string>): NextResponse {
  const redirect = NextResponse.redirect(url);
  from.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  Object.entries(cacheHeaders).forEach(([key, value]) => redirect.headers.set(key, value));
  return redirect;
}

export async function updateSession(request: NextRequest): Promise<NextResponse> {
  const { url, publishableKey } = getSupabaseEnv();
  let response = NextResponse.next({ request });
  const cacheHeaders: Record<string, string> = {};

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet, headers) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.assign(cacheHeaders, headers);
        Object.entries(cacheHeaders).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  const { data, error } = await supabase.auth.getClaims();
  const user = data?.claims.sub ? data.claims : null;
  const { pathname } = request.nextUrl;

  if (user && pathname === ROUTES.login) {
    return redirectKeepingCookies(new URL(POST_LOGIN_PATH, request.url), response, cacheHeaders);
  }
  if (user || isPublicPath(pathname)) return response;
  if (isAuthServiceUnavailable(error)) {
    return new NextResponse("Authentication service unavailable. Please try again.", {
      status: 503,
      headers: { "Cache-Control": "no-store", "Retry-After": "5" },
    });
  }

  const staleCookies = authCookieNames(request);
  if (staleCookies.length === 0) {
    return redirectKeepingCookies(new URL(ROUTES.login, request.url), response, cacheHeaders);
  }
  const redirect = redirectKeepingCookies(loginUrlWithError(request.url, "session_expired"), response, cacheHeaders);
  staleCookies.forEach((name) => redirect.cookies.delete(name));
  return redirect;
}
