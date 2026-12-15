import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/auth/update-session";
import { isPrelaunchLocked } from "@/lib/countdown/is-prelaunch-locked";
import { prelaunchSchedule } from "@/lib/mock-data/event-info";
import { ROUTES } from "@/lib/site-routes";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname !== ROUTES.countdown && isPrelaunchLocked(prelaunchSchedule.endAt, Date.now())) {
    return NextResponse.redirect(new URL(ROUTES.countdown, request.url));
  }
  return updateSession(request);
}

export const config = {
  matcher: ["/((?!_next/|api/|assets/|favicon.ico|.*\\.[a-z0-9]+$).*)"],
};
