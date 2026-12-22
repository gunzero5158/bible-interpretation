import fs from 'node:fs';
import { Readable } from 'node:stream';
import { NextRequest, NextResponse } from 'next/server';
import { getLatestAndroidRelease, resolveAndroidApkPath } from '@/lib/app-release';
import { getCorsHeaders, handleCorsPreflight } from '@/lib/cors';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight(request);
}

function buildDownloadHeaders(
  request: NextRequest,
  fileName: string,
  totalSize: number,
  extra: Record<string, string> = {}
): Record<string, string> {
  return {
    ...getCorsHeaders(request),
    'Content-Type': 'application/vnd.android.package-archive',
    'Content-Disposition': `attachment; filename="${fileName}"`,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff',
    'Content-Length': String(totalSize),
    ...extra,
  };
}

export async function HEAD(request: NextRequest) {
  const release = getLatestAndroidRelease();
  const apk = resolveAndroidApkPath(release);
  if (!apk) {
    return new NextResponse(null, { status: 404, headers: getCorsHeaders(request) });
  }
  return new NextResponse(null, {
    status: 200,
    headers: buildDownloadHeaders(request, release.apkFileName || apk.fileName, apk.sizeBytes),
  });
}

/**
 * Streams the latest signed Android APK with HTTP Range support for reliable downloads.
 */
export async function GET(request: NextRequest) {
  const release = getLatestAndroidRelease();
  const apk = resolveAndroidApkPath(release);

  if (!apk) {
    return NextResponse.json(
      { error: 'Android APK is not uploaded yet' },
      { status: 404, headers: getCorsHeaders(request) }
    );
  }

  const fileName = release.apkFileName || apk.fileName;
  const totalSize = apk.sizeBytes;
  const rangeHeader = request.headers.get('range');

  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (match) {
      const start = match[1] ? Number.parseInt(match[1], 10) : 0;
      const end = match[2] ? Number.parseInt(match[2], 10) : totalSize - 1;

      if (
        Number.isNaN(start) ||
        Number.isNaN(end) ||
        start < 0 ||
        end >= totalSize ||
        start > end
      ) {
        return new NextResponse(null, {
          status: 416,
          headers: {
            ...getCorsHeaders(request),
            'Content-Range': `bytes */${totalSize}`,
          },
        });
      }

      const chunkSize = end - start + 1;
      const nodeStream = fs.createReadStream(apk.filePath, { start, end });
      const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>;

      return new NextResponse(webStream, {
        status: 206,
        headers: buildDownloadHeaders(request, fileName, chunkSize, {
          'Content-Range': `bytes ${start}-${end}/${totalSize}`,
        }),
      });
    }
  }

  const nodeStream = fs.createReadStream(apk.filePath);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>;

  return new NextResponse(webStream, {
    status: 200,
    headers: buildDownloadHeaders(request, fileName, totalSize),
  });
}
