import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Espace membre et pages de compte : hors index, hors sitemap.
        disallow: [
          "/espace",
          "/connexion",
          "/inscription",
          "/mot-de-passe-oublie",
          "/auth/",
        ],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
