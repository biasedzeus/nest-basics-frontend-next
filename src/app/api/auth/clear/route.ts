import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session-shared";

/**
 * GET /api/auth/clear: drops a session cookie that is validly signed but
 * points at a user who no longer exists, then sends the browser to sign in.
 * Without it the proxy (cookie looks fine) and the Data Access Layer (user is
 * gone) would redirect to each other forever.
 */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.nextUrl));
  response.cookies.delete(SESSION_COOKIE);
  return response;
}
