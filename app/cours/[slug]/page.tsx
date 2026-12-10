import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";

export function generateStaticParams() {
  return byKind("cours").map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource || resource.kind !== "cours") return {};

  return {
    title: `${resource.title} — Cours`,
    description: resource.summary,
    alternates: { canonical: `/cours/${resource.slug}` },
  };
}

export default async function CoursDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource || resource.kind !== "cours") notFound();

  return <ResourceDetail resource={resource} backHref="/cours" backLabel="Documents d’exploitation" />;
}
