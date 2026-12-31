import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";
import { previewSrcFor } from "@/lib/preview";
import { resourceDescription, resourceImageUrl } from "@/lib/seo";

export async function generateStaticParams() {
  const items = await byKind("cours");
  return items.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource || resource.kind !== "cours") return {};

  return {
    title: resource.title,
    description: resourceDescription(resource),
    alternates: { canonical: `/cours/${resource.slug}` },
    openGraph: {
      title: resource.title,
      description: resourceDescription(resource),
      type: "article",
      images: [resourceImageUrl(resource)],
    },
  };
}

export default async function CoursDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = await getResource(slug);

  if (!resource || resource.kind !== "cours") notFound();

  return (
    <ResourceDetail
      resource={resource}
      backHref="/cours"
      backLabel="Documents d’exploitation"
      previewSrc={previewSrcFor(resource)}
    />
  );
}
