import type { NextConfig } from 'next';

const STATIC = process.env.STATIC_EXPORT === '1';

const config: NextConfig = {
  ...(STATIC ? { output: 'export' as const, trailingSlash: true, ...(process.env.BASE_PATH ? { basePath: process.env.BASE_PATH } : {}) } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: STATIC,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920],
    imageSizes: [96, 160, 240, 320],
    minimumCacheTTL: 31536000,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  ...(STATIC ? {} : { headers }),
};
async function headers() {
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/:path*', headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ] },
    ];
}
export default config;
