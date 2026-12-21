import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Le livret complet vit hors de /public : il est lu par la route /api/livret.
  outputFileTracingIncludes: {
    "/api/livret": ["./private/**"],
  },
};

export default nextConfig;
