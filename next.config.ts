import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: [
      '@fortawesome/react-fontawesome',
      '@fortawesome/free-solid-svg-icons',
      '@fortawesome/free-brands-svg-icons',
    ],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  // Service pages retired in the 2026-12 wording clean-up; keep their URLs alive.
  async redirects() {
    return [
      {
        source: "/hizmetler/depresyon-terapisi",
        destination: "/hizmetler/bireysel-terapi",
        permanent: true,
      },
      {
        source: "/hizmetler/anksiyete-terapisi",
        destination: "/hizmetler/bireysel-terapi",
        permanent: true,
      },
      {
        source: "/hizmetler/otizm-ozel-egitim",
        destination: "/hizmetler/gelisimsel-degerlendirme",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
