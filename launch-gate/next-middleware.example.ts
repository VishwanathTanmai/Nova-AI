// Integration example for a pre-existing Next.js NOVA AI site.
// Do NOT activate this file unchanged before integrating the production site's source.
import { NextRequest, NextResponse } from "next/server";

const LAUNCH_AT = Date.parse("2026-12-24T18:30:00Z"); // 2026-12-25 00:00 IST
const VERIFY = "/openai-business-profile-68ef77a3c845f3efe35935a2745febc67b27d74bf4aad7742f2c11783405c7ab.html";
const GATE = "/launch-gate/index.html";

export function middleware(request: NextRequest) {
  if (Date.now() >= LAUNCH_AT) return NextResponse.next();
  const url = request.nextUrl;
  if (url.pathname === VERIFY || url.pathname === GATE || url.pathname.startsWith("/_next/")) {
    return NextResponse.next();
  }
  const target = new URL(GATE, request.url);
  target.searchParams.set("return", url.pathname + url.search);
  const response = NextResponse.redirect(target, 307);
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
