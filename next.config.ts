import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Les formulaires admin envoient le PDF complet (livret de plusieurs Mo)
  // dans une action serveur : la limite par défaut de 1 Mo est trop basse.
  experimental: {
    serverActions: {
      bodySizeLimit: "26mb",
    },
  },
  // Le livret complet vit hors de /public : il est lu par la route /api/livret.
  outputFileTracingIncludes: {
    "/api/livret": ["./private/**"],
  },
};

export default nextConfig;
