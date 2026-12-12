import { NextResponse, type NextRequest } from "next/server";

const locales = ["ar", "en"];

/** Pick Arabic or English from the browser's Accept-Language header. */
function pickLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  for (const part of header.split(",")) {
    const tag = part.trim().slice(0, 2).toLowerCase();
    if (locales.includes(tag)) return tag;
  }
  return "ar";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (favicon, images…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
