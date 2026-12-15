import { NextResponse, type NextRequest } from "next/server";
import { loginUrlWithError, POST_LOGIN_PATH } from "@/lib/auth/auth-routes";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

const NO_STORE = { headers: { "Cache-Control": "no-store" } };

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const failure = NextResponse.redirect(loginUrlWithError(request.url, "auth_failed"), NO_STORE);
  if (!code) return failure;

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return failure;
  } catch {
    return failure;
  }
  return NextResponse.redirect(new URL(POST_LOGIN_PATH, request.url), NO_STORE);
}
