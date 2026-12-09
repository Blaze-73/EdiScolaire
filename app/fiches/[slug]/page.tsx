import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";
import { isPublic } from "@/lib/content-access";

export function generateStaticParams() {
  return byKind("fiche").map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource || resource.kind !== "fiche") return {};

  return {
    title: isPublic(resource) ? `${resource.title} — Fiche offerte` : resource.title,
    description: resource.summary,
    alternates: { canonical: `/fiches/${resource.slug}` },
  };
}

export default async function FicheDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource || resource.kind !== "fiche") notFound();

  return <ResourceDetail resource={resource} backHref="/fiches" backLabel="Fiches" />;
}
