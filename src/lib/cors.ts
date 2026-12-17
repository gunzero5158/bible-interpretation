import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_ORIGINS = new Set([
  'https://lampofword.uk',
  'https://www.lampofword.uk',
  'https://localhost',
  'http://localhost',
  'capacitor://localhost',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
]);

function resolveAllowedOrigin(request: NextRequest): string | null {
  const origin = request.headers.get('origin');
  if (!origin) return null;
  if (ALLOWED_ORIGINS.has(origin)) {
    return origin;
  }
  if (/^https?:\/\/localhost(:\d+)?$/i.test(origin)) {
    return origin;
  }
  return null;
}

/**
 * Build CORS response headers for cross-origin mobile app (Capacitor) requests.
 */
export function getCorsHeaders(request: NextRequest): Record<string, string> {
  const allowedOrigin = resolveAllowedOrigin(request);
  if (!allowedOrigin) return {};

  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

/**
 * Respond to CORS preflight OPTIONS requests.
 */
export function handleCorsPreflight(request: NextRequest): NextResponse {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(request),
  });
}
