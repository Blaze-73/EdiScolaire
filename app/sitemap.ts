import type { MetadataRoute } from "next";
import { getAllResources, resourceHref } from "@/lib/catalogue";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const resources = await getAllResources();
  const routes: { path: string; priority: number; frequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, frequency: "weekly" },
    { path: "/librairie", priority: 0.9, frequency: "weekly" },
    { path: "/fiches", priority: 0.9, frequency: "weekly" },
    { path: "/extrait", priority: 0.9, frequency: "monthly" },
    { path: "/cours", priority: 0.9, frequency: "weekly" },
    { path: "/formation", priority: 0.8, frequency: "weekly" },
    { path: "/conseil", priority: 0.8, frequency: "monthly" },
    { path: "/abonnement", priority: 0.9, frequency: "monthly" },
    { path: "/ecoles", priority: 0.8, frequency: "monthly" },
    { path: "/demande", priority: 0.7, frequency: "monthly" },
    { path: "/contact", priority: 0.6, frequency: "monthly" },
    { path: "/a-propos", priority: 0.6, frequency: "monthly" },
    { path: "/faq", priority: 0.6, frequency: "monthly" },
    { path: "/mentions-legales", priority: 0.3, frequency: "monthly" },
    { path: "/cgv", priority: 0.3, frequency: "monthly" },
    { path: "/confidentialite", priority: 0.3, frequency: "monthly" },
  ];

  // Les pages fixes n’ont pas de date de modification fiable : on l’omet
  // plutôt que d’annoncer « maintenant » à chaque déploiement.
  return [
    ...routes.map((route) => ({
      url: `${site.url}${route.path}`,
      changeFrequency: route.frequency,
      priority: route.priority,
    })),
    ...resources.map((resource) => ({
      url: `${site.url}${resourceHref(resource)}`,
      lastModified: new Date(resource.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
