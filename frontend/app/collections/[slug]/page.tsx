import React from "react";
import { notFound } from "next/navigation";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { CollectionClient } from "@/components/CollectionClient";

export function generateStaticParams() {
  return [
    { slug: "all" },
    { slug: "new-drops" },
    { slug: "clearance-sale" },
    ...CATEGORIES.map((c) => ({ slug: c.slug })),
  ];
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "all") {
    return (
      <CollectionClient
        slug="all"
        title="All Wall Posters"
        description="Browse the complete DEE:WARS archive across all 10 curated poster categories."
        initialProducts={PRODUCTS}
      />
    );
  }

  if (slug === "new-drops") {
    return (
      <CollectionClient
        slug="new-drops"
        title="2026 New Drops"
        description="Freshly printed archival releases in A4, A3, A2, and A1."
        initialProducts={PRODUCTS.filter((p) => p.isNewDrop)}
      />
    );
  }

  if (slug === "clearance-sale") {
    return (
      <CollectionClient
        slug="clearance-sale"
        title="Clearance Sale"
        description="Collector editions starting under ₹499/-. Limited print runs."
        initialProducts={PRODUCTS.filter((p) => p.isClearance)}
      />
    );
  }

  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const catProducts = PRODUCTS.filter((p) => p.category === category.slug);

  return (
    <CollectionClient
      slug={category.slug}
      title={category.name}
      description={category.tagline}
      initialProducts={catProducts}
    />
  );
}
