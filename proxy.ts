import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Svenska är standardspråk och visas utan prefix: /arkiv renderas av
// app/[lang]/arkiv med lang = "sv". Engelska ligger under /en.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  const url = request.nextUrl.clone();

  // /sv/... is never a public address — send it to the unprefixed one.
  if (pathname === "/sv" || pathname.startsWith("/sv/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = pathname === "/" ? "/sv" : `/sv${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except Next internals and files (anything with a dot:
  // images, robots.txt, sitemap.xml, icons …).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
