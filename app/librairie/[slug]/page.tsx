import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";
import { previewSrcFor } from "@/lib/preview";
import { resourceDescription, resourceImageUrl } from "@/lib/seo";

export async function generateStaticParams() {
  const items = await byKind("livret");
  return items.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource || resource.kind !== "livret") return {};

  return {
    title: resource.title,
    description: resourceDescription(resource),
    alternates: { canonical: `/librairie/${resource.slug}` },
    openGraph: {
      title: resource.title,
      description: resourceDescription(resource),
      type: "article",
      images: [resourceImageUrl(resource)],
    },
  };
}

export default async function LivretPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = await getResource(slug);

  if (!resource || resource.kind !== "livret") notFound();

  const previewSrc = previewSrcFor(resource);

  return (
    <ResourceDetail
      resource={resource}
      backHref="/librairie"
      backLabel="Librairie"
      previewSrc={previewSrc}
    />
  );
}
