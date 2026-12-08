import { NextResponse, type NextRequest } from "next/server";
import { isPrelaunchLocked } from "@/lib/countdown/is-prelaunch-locked";
import { prelaunchSchedule } from "@/lib/mock-data/event-info";
import { ROUTES } from "@/lib/site-routes";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === ROUTES.countdown) return NextResponse.next();
  if (!isPrelaunchLocked(prelaunchSchedule.endAt, Date.now())) return NextResponse.next();
  return NextResponse.redirect(new URL(ROUTES.countdown, request.url));
}

export const config = {
  matcher: ["/((?!_next/|api/|assets/|favicon.ico|.*\\.[a-z0-9]+$).*)"],
};
