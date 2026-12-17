/**
 * Resolve API endpoints cleanly for both Web (same-origin) and Capacitor Android
 * builds (pointing to the live production backend).
 */
const RAW_API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || '').trim().replace(/\/+$/, '');

export function isMobileExportBuild(): boolean {
  return process.env.NEXT_PUBLIC_APP_MODE === 'mobile';
}

export function getApiBaseUrl(): string {
  return RAW_API_BASE;
}

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (!RAW_API_BASE) return normalizedPath;
  return `${RAW_API_BASE}${normalizedPath}`;
}

export function getVerseDetailHref(id: string): string {
  if (isMobileExportBuild()) {
    return `/verses/detail?id=${encodeURIComponent(id)}`;
  }
  return `/verses/${id}`;
}
