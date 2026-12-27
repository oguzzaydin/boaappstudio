import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // The file has no extension, and iOS expects JSON.
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        // The letter is in the URL fragment, so nothing about this page may leak or go stale.
        source: "/apps/sanayuruyorum/yol",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "no-cache" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        // The quest and the time are in the URL fragment.
        source: "/outdex/av",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "no-cache" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      // Walking to You letter links. A static file, so the site layout and analytics never load.
      beforeFiles: [
        {
          source: "/apps/sanayuruyorum/yol",
          destination: "/apps/sanayuruyorum/yol.html",
        },
        // Outdex challenges, for the same reason a static file.
        { source: "/outdex/av", destination: "/outdex/av.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      {
        source: "/privacy-policy/rollbye",
        destination: "/apps/rollbye/privacy",
        permanent: true,
      },
      {
        source: "/terms-of-service/rollbye",
        destination: "/apps/rollbye/terms",
        permanent: true,
      },
      {
        source: "/privacy-policy/fake-incoming-call-prank",
        destination: "/apps/fakeincomingcall/privacy",
        permanent: true,
      },
      {
        source: "/terms-of-service/fake-incoming-call-prank",
        destination: "/apps/fakeincomingcall/terms",
        permanent: true,
      },
      {
        source: "/apps/fake-incoming-call-prank",
        destination: "/apps/fakeincomingcall",
        permanent: true,
      },
      {
        source: "/apps/cengelbulmaca",
        destination: "/apps/cengel-bulmaca",
        permanent: true,
      },
      {
        source: "/apps/cengelbulmaca/privacy",
        destination: "/apps/cengel-bulmaca/privacy",
        permanent: true,
      },
      {
        source: "/apps/cengelbulmaca/terms",
        destination: "/apps/cengel-bulmaca/terms",
        permanent: true,
      },
      {
        source: "/apps/cengelbulmaca/delete-data",
        destination: "/apps/cengel-bulmaca/delete-data",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
