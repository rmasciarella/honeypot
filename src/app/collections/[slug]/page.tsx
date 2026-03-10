import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CollectionPage } from "@/components/storefront/collection-page";
import { StorefrontShell } from "@/components/storefront/storefront-shell";
import {
  getAllProducts,
  getAllCollectionDefinitions,
  getCollectionPageData,
  storeInfo,
} from "@/lib/storefront";

interface CollectionRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getAllCollectionDefinitions().map((collection) => ({
    slug: collection.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: CollectionRouteProps): Promise<Metadata> {
  const resolvedParams = await params;
  const collection = await getCollectionPageData(resolvedParams.slug);

  if (!collection) {
    return {};
  }

  return {
    title: `${collection.definition.title} | ${storeInfo.name}`,
    description: collection.definition.blurb,
  };
}

export default async function CollectionRoute({ params }: CollectionRouteProps) {
  const resolvedParams = await params;
  const collection = await getCollectionPageData(resolvedParams.slug);

  if (!collection) {
    notFound();
  }

  const allProducts = await getAllProducts();

  return (
    <StorefrontShell products={allProducts}>
      <CollectionPage
        collection={collection.definition}
        products={collection.products}
      />
    </StorefrontShell>
  );
}
