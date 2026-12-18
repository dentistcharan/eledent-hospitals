import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const redirects: Record<string, string> = {
  "/services/smile-makeover-in-hyderabad": "/services/smile-makeover-hyderabad",
  "/services/advanced-dental-implants": "/services/advanced-and-painless-dental-implants",
};

const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const destination = redirects[pathname];
  const response = destination
    ? (() => {
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = destination;
        return NextResponse.redirect(redirectUrl, 301);
      })()
    : NextResponse.next();

  // Keep the original campaign attribution available if a visitor browses to
  // another page before submitting a lead form.
  for (const param of ATTRIBUTION_PARAMS) {
    const value = request.nextUrl.searchParams.get(param)?.trim();
    if (value) {
      response.cookies.set(param, value.slice(0, 500), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 90,
        path: "/",
      });
    }
  }

  return response;
}
