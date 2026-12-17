import { NextRequest, NextResponse } from 'next/server';
import { resolveAIProvider } from '@/lib/ai/provider';
import { getCorsHeaders, handleCorsPreflight } from '@/lib/cors';

export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight(request);
}

/**
 * Lightweight health check endpoint for RackNerd VPS systemd/reverse-proxy verification.
 * Exposes active AI provider metadata without revealing any credentials.
 */
export async function GET(request: NextRequest) {
  const resolved = resolveAIProvider();
  const corsHeaders = getCorsHeaders(request);

  return NextResponse.json(
    {
      status: 'ok',
      service: 'light-of-the-word',
      provider: resolved.provider,
      model: resolved.model,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        ...corsHeaders,
        'Cache-Control': 'no-store',
      },
    }
  );
}
