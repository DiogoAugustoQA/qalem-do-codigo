import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES } from "@/i18n/config";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip internal Next.js routes, API routes, and static files with extensions
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    /\.[^/]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Canonicalize explicit /pt prefix to unprefixed default URLs
  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const cleanUrl = request.nextUrl.clone();
    const stripped = pathname.replace(new RegExp(`^/${DEFAULT_LOCALE}(?=/|$)`), "");
    // Collapse any repeated leading slashes or backslashes to prevent open-redirect ambiguity
    const normalizedPath = `/${stripped.replace(/^[/\\]+/, "")}`;
    cleanUrl.pathname = normalizedPath;
    return NextResponse.redirect(cleanUrl);
  }

  // Allow non-default locale prefixes (/en, /es) directly
  const hasLocalePrefix = LOCALES.some(
    (loc) =>
      loc !== DEFAULT_LOCALE &&
      (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`))
  );
  if (hasLocalePrefix) {
    return NextResponse.next();
  }

  // Internally rewrite unprefixed routes to /pt/...
  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(rewriteUrl);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
