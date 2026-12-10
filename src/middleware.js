import { NextResponse } from "next/server";

// Routes are lowercase; send old links like /About or /Contact to them.
// (next.config redirects match case-insensitively, so they can't do this without looping.)
export function middleware(req) {
  const { pathname } = req.nextUrl;
  if (pathname === pathname.toLowerCase()) return;
  const url = req.nextUrl.clone();
  url.pathname = pathname.toLowerCase();
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: "/((?!_next|.*\\.).*)" };
