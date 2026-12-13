import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";
import { isPublic } from "@/lib/content-access";
import { resourceImageUrl } from "@/lib/seo";

export const revalidate = 300;

export async function generateStaticParams() {
  const items = await byKind("fiche");
  return items.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource || resource.kind !== "fiche") return {};

  return {
    title: isPublic(resource) ? `${resource.title} · Fiche offerte` : resource.title,
    description: resource.summary,
    alternates: { canonical: `/fiches/${resource.slug}` },
    openGraph: {
      title: resource.title,
      description: resource.summary,
      type: "article",
      images: [resourceImageUrl(resource)],
    },
  };
}

export default async function FicheDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = await getResource(slug);

  if (!resource || resource.kind !== "fiche") notFound();

  return (
    <ResourceDetail
      resource={resource}
      backHref="/fiches"
      backLabel="Fiches"
      showCover={false}
    />
  );
}
