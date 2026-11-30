import type { Resource } from "@/content/types";
import { cycles, domaines, kinds } from "@/content/taxonomy";
import { resourceHref } from "@/lib/catalogue";
import { site } from "@/lib/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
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
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.countryCode,
    },
    areaServed: { "@type": "Country", name: "Maroc" },
    knowsLanguage: ["fr", "ar"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    inLanguage: "fr",
    description: site.description,
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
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
      description: resource.summary,
      brand: { "@type": "Brand", name: site.name },
      category,
      url,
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
    description: resource.summary,
    url,
    learningResourceType: kinds[resource.kind].label,
    educationalLevel: resource.niveau,
    inLanguage: "fr",
    isAccessibleForFree: Boolean(resource.free),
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
