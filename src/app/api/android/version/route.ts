import { NextRequest, NextResponse } from 'next/server';
import { getLatestAndroidRelease } from '@/lib/app-release';
import { getCorsHeaders, handleCorsPreflight } from '@/lib/cors';

export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight(request);
}

/**
 * Returns latest Android APK release metadata for manual in-app update checks.
 */
export async function GET(request: NextRequest) {
  const release = getLatestAndroidRelease();
  const corsHeaders = getCorsHeaders(request);

  return NextResponse.json(release, {
    status: 200,
    headers: {
      ...corsHeaders,
      'Cache-Control': 'no-store',
    },
  });
}
