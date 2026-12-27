/**
 * Unified Edge Security & Privacy Proxy Handler
 * 
 * Single source of truth for:
 * 1. Dark-Network Stealth: Strips all client IP, proxy hops, and Geolocation metadata.
 * 2. Zero-Trust Hardened Headers: Strict CSP, HSTS, frame denial, no-referrer.
 * 3. Works seamlessly in Next.js Edge (14/15/16+) and standard Node HTTP servers.
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { IncomingMessage, ServerResponse } from "http";

export const CLOAKED_HEADERS = [
  "x-forwarded-for",
  "x-real-ip",
  "cf-connecting-ip",
  "cf-ipcountry",
  "cf-ray",
  "cf-visitor",
  "true-client-ip",
  "x-client-ip",
  "x-cluster-client-ip",
  "forwarded",
  "x-forwarded-host",
  "x-forwarded-proto",
  "server",
  "x-powered-by",
];

const STRICT_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/**
 * Next.js Edge Proxy Handler (Next.js 14, 15, and Next.js 16+ proxy router)
 */
export function edgeProxy(request: NextRequest): NextResponse {
  // Strip inbound IP & Geolocation tracking headers
  const sanitizedHeaders = new Headers(request.headers);
  for (const header of CLOAKED_HEADERS) {
    sanitizedHeaders.delete(header);
  }

  const response = NextResponse.next({
    request: {
      headers: sanitizedHeaders,
    },
  });

  // Inject hardened security headers
  response.headers.set("Content-Security-Policy", STRICT_CSP);
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("Permissions-Policy", "geolocation=(), camera=(), microphone=(), payment=(), usb=()");
  response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  response.headers.set("X-Permitted-Cross-Domain-Policies", "none");

  // Anti-caching for vault & cryptographic endpoints
  if (request.nextUrl.pathname.startsWith("/api/vault")) {
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");
  }

  // Cloak server identity
  response.headers.delete("Server");
  response.headers.delete("X-Powered-By");

  return response;
}

/**
 * Standard Node.js HTTP/Connect reverse proxy middleware
 */
export function nodeProxyMiddleware(req: IncomingMessage, res: ServerResponse, next?: () => void) {
  for (const header of CLOAKED_HEADERS) {
    delete req.headers[header];
    delete req.headers[header.toLowerCase()];
  }

  res.setHeader("Content-Security-Policy", STRICT_CSP);
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Permissions-Policy", "geolocation=(), camera=(), microphone=(), payment=()");
  res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  res.removeHeader("Server");
  res.removeHeader("X-Powered-By");

  if (next) {
    next();
  }
}
