import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";
import { resourceImageUrl } from "@/lib/seo";

export function generateStaticParams() {
  return byKind("livret").map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource || resource.kind !== "livret") return {};

  return {
    title: `${resource.title} — Livret`,
    description: resource.summary,
    alternates: { canonical: `/librairie/${resource.slug}` },
    openGraph: {
      title: resource.title,
      description: resource.summary,
      type: "article",
      images: [resourceImageUrl(resource)],
    },
  };
}

export default async function LivretPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource || resource.kind !== "livret") notFound();

  return <ResourceDetail resource={resource} backHref="/librairie" backLabel="Librairie" />;
}
