import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { APP_ROUTES, SESSION_COOKIE } from "@/lib/session-shared";

const AUTH_ROUTES = ["/login", "/signup"];

/**
 * Optimistic auth check: redirects based on whether the session cookie is
 * valid. Real authorization happens in the Data Access Layer (src/lib/dal.ts)
 * close to every data read and mutation.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAppRoute = APP_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const isAuthRoute = AUTH_ROUTES.includes(pathname);
  if (!isAppRoute && !isAuthRoute) return NextResponse.next();

  const isAuthenticated = await hasValidSession(request);

  if (isAppRoute && !isAuthenticated) {
    const url = new URL("/login", request.nextUrl);
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/home", request.nextUrl));
  }

  return NextResponse.next();
}

async function hasValidSession(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const secret = process.env.SESSION_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret), {
      algorithms: ["HS256"],
    });
    return true;
  } catch {
    return false;
  }
}

export const config = {
  // Skip API routes (they authorize themselves), Next internals and files.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
