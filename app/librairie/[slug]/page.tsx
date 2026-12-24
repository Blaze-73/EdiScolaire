import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource-detail";
import { byKind, getResource } from "@/lib/catalogue";
import { resourceImageUrl } from "@/lib/seo";

export const revalidate = 300;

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
    title: `${resource.title} · Livret`,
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
  const resource = await getResource(slug);

  if (!resource || resource.kind !== "livret") notFound();

  const previewPath = path.join(
    process.cwd(),
    "public",
    "pdf",
    "apercu",
    `${resource.slug}.pdf`,
  );
  const previewSrc = existsSync(previewPath)
    ? `/pdf/apercu/${resource.slug}.pdf`
    : undefined;

  return (
    <ResourceDetail
      resource={resource}
      backHref="/librairie"
      backLabel="Librairie"
      previewSrc={previewSrc}
    />
  );
}
