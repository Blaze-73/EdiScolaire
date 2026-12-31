import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Origine Supabase pour les images de couverture et l’authentification.
const supabaseOrigin = (() => {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://mmwicbpfiohwicbqvxbd.supabase.co";
  try {
    return new URL(raw).origin;
  } catch {
    return "https://*.supabase.co";
  }
})();

/**
 * En-têtes envoyés par le serveur sur toutes les pages.
 * La politique de contenu autorise le script inline de Next.js (données de la
 * page) et de notre thème, mais bloque tout autre script, cadre ou objet.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseOrigin} https://*.supabase.co`,
  "font-src 'self' data:",
  `connect-src 'self' ${supabaseOrigin} https://*.supabase.co wss://*.supabase.co${
    isDev ? " ws://localhost:* ws://127.0.0.1:*" : ""
  }`,
  "worker-src 'self' blob:",
  "media-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Les formulaires admin envoient le PDF complet (livret de plusieurs Mo),
  // sa couverture et ses pages d'aperçu : la limite par défaut de 1 Mo est
  // trop basse, et 25 Mo de PDF + les images dépassent 26 Mo.
  experimental: {
    serverActions: {
      bodySizeLimit: "32mb",
    },
  },
  // Le livret complet vit hors de /public : il est lu par la route /api/livret.
  outputFileTracingIncludes: {
    "/api/livret": ["./private/**"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
