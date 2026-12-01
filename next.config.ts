import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },

  // Security headers on every page, including the dashboard and the API.
  // frame-ancestors 'none' and X-Frame-Options DENY stop any site framing the
  // dashboard and tricking a signed-in customer into clicking inside it.
  // nosniff stops a response being treated as a type it is not, and the
  // referrer policy keeps dashboard URLs out of third-party logs.
  // Deliberately no default-src: this is frame control, not a full CSP, so it
  // cannot break a page that loads its own scripts.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
