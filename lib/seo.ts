import type { Resource } from "@/content/types";
import { cycles, domaines, kinds } from "@/content/taxonomy";
import { resourceHref } from "@/lib/catalogue";
import { isPublic } from "@/lib/content-access";
import { site } from "@/lib/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    description: site.description,
    slogan: site.tagline,
    telephone: site.phone,
    email: site.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "customer service",
        areaServed: "MA",
        availableLanguage: ["fr", "ar"],
      },
      {
        "@type": "ContactPoint",
        telephone: site.phone2,
        contactType: "conseil et rédaction sur mesure",
        areaServed: "MA",
        availableLanguage: ["fr", "ar"],
      },
    ],
    areaServed: { "@type": "Country", name: "Maroc" },
    knowsLanguage: ["fr", "ar"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "fr",
    description: site.description,
    publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
  };
}

/**
 * Questions fréquentes : reprend mot pour mot les questions et les réponses
 * affichées sur la page. Google exige que le balisage corresponde au texte visible.
 */
export function faqJsonLd(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/**
 * Image du produit : la couverture de la ressource si elle existe, sinon
 * l'image Open Graph du site. Google demande au moins une image par produit.
 */
export function resourceImageUrl(resource: Pick<Resource, "image">): string {
  return new URL(resource.image ?? "/opengraph-image", site.url).toString();
}

/**
 * Description factuelle d'un document : son résumé, sinon son type, son cycle
 * et son niveau. Un document importé sans résumé garde une description utile.
 */
export function resourceDescription(
  resource: Pick<Resource, "summary" | "kind" | "cycle" | "niveau">,
): string {
  const summary = resource.summary.trim();
  if (summary) return summary;
  const cycle = cycles.find((item) => item.id === resource.cycle)?.label ?? "";
  return [
    `${kinds[resource.kind].label} de français`,
    cycle,
    resource.niveau,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function resourceJsonLd(resource: Resource) {
  const url = `${site.url}${resourceHref(resource)}`;
  const category = `${resource.domaine ? domaines[resource.domaine] : "Français"} · ${
    cycles.find((cycle) => cycle.id === resource.cycle)?.label ?? ""
  }`;

  if (typeof resource.price === "number" && !resource.free) {
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: resource.title,
      description: resourceDescription(resource),
      image: [resourceImageUrl(resource)],
      brand: { "@type": "Brand", name: site.name },
      category,
      url,
      audience: { "@type": "EducationalAudience", educationalRole: ["teacher", "parent"] },
      offers: {
        "@type": "Offer",
        price: resource.price,
        priceCurrency: "MAD",
        availability: "https://schema.org/InStock",
        url,
        seller: { "@type": "Organization", name: site.name },
      },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: resource.title,
    description: resourceDescription(resource),
    url,
    learningResourceType: kinds[resource.kind].label,
    ...(resource.niveau ? { educationalLevel: resource.niveau } : {}),
    educationalAlignment: {
      "@type": "AlignmentObject",
      alignmentType: "educationalSubject",
      targetName: category,
    },
    datePublished: resource.publishedAt,
    audience: { "@type": "EducationalAudience", educationalRole: ["teacher", "parent"] },
    inLanguage: "fr",
    isAccessibleForFree: isPublic(resource),
    about: resource.domaine ? domaines[resource.domaine] : "Français",
    provider: {
      "@type": "EducationalOrganization",
      name: site.name,
      url: site.url,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
