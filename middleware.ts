import { NextResponse, type NextRequest } from "next/server";

import { checkAdminAuth } from "@/lib/admin-auth";

function unauthorized() {
  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "Cache-Control": "no-store",
      "WWW-Authenticate": 'Basic realm="Admin Area"',
    },
  });
}

async function adminGate(request: NextRequest) {
  const result = await checkAdminAuth(request.headers.get("authorization"));

  if (result === "unconfigured") {
    return new NextResponse("Admin access is not configured.", {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  if (result !== "ok") {
    return unauthorized();
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");

  return response;
}

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    return adminGate(request);
  }
  return NextResponse.next();
}

export const config = {
  // Visit logging is off. Middleware now runs only for /admin, which keeps
  // its Basic-auth gate. Other pages and APIs skip middleware entirely.
  matcher: ["/admin", "/admin/:path*"],
};
