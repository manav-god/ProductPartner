import path from "node:path";
import { fileURLToPath } from "node:url";
import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import { movedPages } from "./src/lib/moved-pages";

const nextConfig: NextConfig = {
  experimental: {
    // Put each page's CSS in its HTML, so phones can draw the first text without waiting for more files.
    inlineCss: true,
  },
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
  images: {
    // Pictures uploaded in the CMS (blog), so they can be resized for each screen.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kznlwggfprbcpwjyxebp.supabase.co",
        pathname: "/storage/v1/object/public/media/**",
      },
    ],
  },
  async redirects() {
    // old flat addresses -> address under the parent industry page (permanent)
    // (an old address with a trailing slash first loses the slash, then lands here)
    return movedPages.map(([from, to]) => ({ source: from, destination: to, permanent: true }));
  },
  async headers() {
    return [
      {
        // Images in /public: let browsers and Vercel's CDN keep them for 30 days instead of re-checking on every visit.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default withPayload(nextConfig);
