import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Production Optimizations ────────────────────────────

  /** Enable React Strict Mode for development best practices. */
  reactStrictMode: true,

  /**
   * Use the Next.js compiler to remove the `console.*` calls from
   * production bundles — keeps logs during development but drops
   * everything except `console.error` and `console.warn` in production.
   */
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  // ── Image Configuration ─────────────────────────────────

  images: {
    // Allow loading images from common CDNs and the site itself
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.vercel.app",
      },
    ],
  },

  // ── Security Headers (additional to vercel.json) ─────────

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/:path(.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot|otf|css|js))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
