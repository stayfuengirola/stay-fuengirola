import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  images: {
    formats: ["image/avif", "image/webp"]
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  // Historical indexed guide URLs: preserve language and content; never redirect to home.
  redirects: async () => [
    { source: "/fi/opas/liikkuminen", destination: "/fi/opas/liikkuminen-fuengirolassa", permanent: true },
    { source: "/sv/guide/utflykter", destination: "/sv/guide/dagsutflykter-fran-fuengirola", permanent: true },
    { source: "/sv/guide/transport", destination: "/sv/guide/ta-sig-runt-i-fuengirola", permanent: true },
    { source: "/fi/opas/retket", destination: "/fi/opas/paivaretket-fuengirolasta", permanent: true },
    { source: "/no/guide/utflukter", destination: "/no/guide/dagsturer-fra-fuengirola", permanent: true },
    { source: "/no/guide/transport", destination: "/no/guide/transport-i-fuengirola", permanent: true },
    { source: "/en/guide/excursions", destination: "/en/guide/day-trips-from-fuengirola", permanent: true },
    { source: "/es/guia/transporte", destination: "/es/guia/transporte-en-fuengirola", permanent: true },
    { source: "/en/guide/transport", destination: "/en/guide/getting-around-fuengirola", permanent: true },
  ],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" }
        ]
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }]
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }]
      }
    ];
  }
};

export default nextConfig;
