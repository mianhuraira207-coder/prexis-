import type { NextRequest } from "next/server";
import { edgeProxy } from "./proxy";

/**
 * Next.js Edge Middleware Bridge
 * 
 * In Next.js 14/15, this entry point forwards directly to `src/proxy.ts`
 * (the single source of truth for edge security headers & cloaking).
 * If running on Next.js 16+, `src/proxy.ts` handles the edge proxy directly.
 */
export function middleware(request: NextRequest) {
  return edgeProxy(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
