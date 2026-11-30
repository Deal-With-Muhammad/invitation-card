import type { NextConfig } from "next";

// The site moved from invite.dealwithmuhammad.com to enveloved.com in December 2026.
// Every old link must keep opening, so the old host stays routed to this Worker
// (wrangler.jsonc). While this is false the old host serves the site itself; when
// true it sends every page to the same path on enveloved.com (301). The API is
// left alone either way: the payment webhook and /api/handoff are called there.
const REDIRECT_OLD_HOST = false;

const NEW = "https://enveloved.com";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www.enveloved.com" }], destination: `${NEW}/:path*`, permanent: true },
      ...(REDIRECT_OLD_HOST
        ? [{ source: "/:path((?!api/).*)", has: [{ type: "host" as const, value: "invite.dealwithmuhammad.com" }], destination: `${NEW}/:path`, permanent: true }]
        : []),
    ];
  },
};

export default nextConfig;
