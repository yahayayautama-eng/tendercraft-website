import type { NextConfig } from "next";
import path from "path";

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://www.clarity.ms https://*.clarity.ms;
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://*.supabase.co https://tendercrafthq.com https://tendercraft-website.vercel.app https://*.clarity.ms https://c.bing.com;
  font-src 'self' data:;
  connect-src 'self' https://*.supabase.co wss://*.supabase.co https://tendercraft-website.vercel.app https://tendercrafthq.com https://*.clarity.ms https://c.bing.com;
  frame-ancestors 'none';
  form-action 'self';
  base-uri 'self';
  object-src 'none';
`.replace(/\s{2,}/g, ' ').trim();

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  experimental: {
    // Inline the stylesheet into the HTML so first paint never waits on a CSS request.
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.tendercrafthq.com' }],
        destination: 'https://tendercrafthq.com/:path*',
        permanent: true,
      },
      // "Compare all kits and the $27 bundle" on the Tenderprints page points back at
      // /printables, so visitors coming from that page go to the bundle instead
      {
        source: '/printables',
        has: [{ type: 'header', key: 'referer', value: 'https://tendercraft-bio\\.vercel\\.app.*' }],
        destination: 'https://pixelgrit.gumroad.com/l/dpetsq',
        permanent: false,
      },
      // The printables link in the TikTok bio and Gumroad store opens the Tenderprints page
      {
        source: '/printables',
        destination: 'https://tendercraft-bio.vercel.app',
        permanent: false,
      },
      // Buttons on the Tenderprints page: the free board PDF, and each kit on Gumroad
      {
        source: '/printables/first-then-board',
        destination: 'https://tendercraft-bio.vercel.app/starter-kit.pdf',
        permanent: false,
      },
      {
        source: '/printables/morning-routine-cards',
        destination: 'https://pixelgrit.gumroad.com/l/morning-first-then',
        permanent: false,
      },
      {
        source: '/printables/bedtime-routine-cards',
        destination: 'https://pixelgrit.gumroad.com/l/bedtime-first-then',
        permanent: false,
      },
      {
        source: '/printables/dentist-visit-story',
        destination: 'https://pixelgrit.gumroad.com/l/dentist-social-story',
        permanent: false,
      },
      {
        source: '/printables/haircut-story',
        destination: 'https://pixelgrit.gumroad.com/l/haircut-social-story',
        permanent: false,
      },
      // Old /printables URLs Google still requests (404 in Search Console)
      {
        source: '/printables/downloads/:file*',
        destination: '/apps/visual-schedule-board/first-then-board-guide',
        permanent: true,
      },
      {
        source: '/apps/large-print-crosswords/free-crossword-app-for-seniors',
        destination: '/apps/large-print-crosswords/crossword-app-for-seniors',
        permanent: true,
      },
      {
        source: '/printables/:path*',
        destination: '/apps/visual-schedule-board',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
