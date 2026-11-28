import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";

export function generateStaticParams() {
  return byKind("formation").map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource || resource.kind !== "formation") return {};

  return {
    title: `${resource.title} — Formation`,
    description: resource.summary,
    alternates: { canonical: `/formation/${resource.slug}` },
  };
}

export default async function FormationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource || resource.kind !== "formation") notFound();

  return <ResourceDetail resource={resource} backHref="/formation" backLabel="Formation" />;
}
