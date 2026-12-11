import { NextResponse } from 'next/server';
import { resolveAIProvider } from '@/lib/ai/provider';

/**
 * Lightweight health check endpoint for RackNerd VPS systemd/reverse-proxy verification.
 * Exposes active AI provider metadata without revealing any credentials.
 */
export async function GET() {
  const resolved = resolveAIProvider();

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
        'Cache-Control': 'no-store',
      },
    }
  );
}
