import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/constants";
import { verifySession } from "@/lib/jwt";

const PUBLIC_ADMIN_PAGES = [
  "/admin/login",
  "/admin/forgot-password",
  "/admin/reset-password",
  "/admin/invite",
];

const PUBLIC_ADMIN_APIS = [
  "/api/admin/auth/login",
  "/api/admin/auth/forgot",
  "/api/admin/auth/reset",
  "/api/admin/auth/invite",
];

function withAdminHeaders(response: NextResponse) {
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminPage = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");
  if (!isAdminPage && !isAdminApi) return NextResponse.next();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? verifySession(token) : null;

  if (isAdminApi) {
    if (PUBLIC_ADMIN_APIS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
      return withAdminHeaders(NextResponse.next());
    }
    if (!session) {
      return withAdminHeaders(NextResponse.json({ ok: false, error: "Sign in required." }, { status: 401 }));
    }
    return withAdminHeaders(NextResponse.next());
  }

  const isPublicPage = PUBLIC_ADMIN_PAGES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!session && !isPublicPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", pathname);
    return withAdminHeaders(NextResponse.redirect(url));
  }
  if (session && pathname === "/admin/login") {
    return withAdminHeaders(NextResponse.redirect(new URL("/admin", request.url)));
  }

  return withAdminHeaders(NextResponse.next());
}

export const config = {
  matcher: ["/admin/:path*", "/admin", "/api/admin/:path*"],
};
