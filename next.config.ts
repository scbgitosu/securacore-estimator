import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Allow embedding in Wix iframes. (X-Frame-Options has no
          // wildcard/ALLOWALL value in the spec — modern browsers ignore
          // such headers — so we rely on CSP frame-ancestors.)
          { key: 'Content-Security-Policy', value: 'frame-ancestors *' },
          // Keep the bare vercel.app page out of Google, but let Google
          // count its content as part of the Wix page that embeds it.
          { key: 'X-Robots-Tag', value: 'noindex, indexifembedded' },
        ],
      },
    ];
  },
};

export default nextConfig;
