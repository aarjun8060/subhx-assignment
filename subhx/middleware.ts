import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LS_KEY } from "./constants";

export async function middleware(request: NextRequest) {
  const refreshToken = request.cookies.get(LS_KEY.refresh_token)?.value;
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname.startsWith("/auth");
  const isDashboardRoute = pathname.startsWith("/dashboard");

  if (pathname === "/") {
    return NextResponse.redirect(
      new URL(refreshToken ? "/dashboard" : "/auth", request.url)
    );
  }

  if (isDashboardRoute && !refreshToken) {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  if (isAuthRoute && refreshToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/auth/:path*", "/dashboard/:path*"],
};
