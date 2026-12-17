import type { NextConfig } from 'next';

const isMobileExport = process.env.NEXT_MOBILE_EXPORT === '1';
const isStandalone = !isMobileExport && process.env.NEXT_STANDALONE === '1';

const nextConfig: NextConfig = {
  ...(isMobileExport
    ? {
        output: 'export' as const,
        trailingSlash: true,
      }
    : isStandalone
      ? { output: 'standalone' as const }
      : {}),
  images: {
    ...(isMobileExport ? { unoptimized: true } : {}),
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
