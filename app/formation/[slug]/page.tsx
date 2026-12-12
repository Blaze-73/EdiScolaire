import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";
import { resourceImageUrl } from "@/lib/seo";

export const revalidate = 300;

export async function generateStaticParams() {
  const items = await byKind("formation");
  return items.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource || resource.kind !== "formation") return {};

  return {
    title: `${resource.title} — Formation`,
    description: resource.summary,
    alternates: { canonical: `/formation/${resource.slug}` },
    openGraph: {
      title: resource.title,
      description: resource.summary,
      type: "article",
      images: [resourceImageUrl(resource)],
    },
  };
}

export default async function FormationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = await getResource(slug);

  if (!resource || resource.kind !== "formation") notFound();

  return <ResourceDetail resource={resource} backHref="/formation" backLabel="Formation" />;
}
