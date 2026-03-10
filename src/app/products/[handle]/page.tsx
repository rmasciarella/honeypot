import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductPage } from "@/components/storefront/product-page";
import { StorefrontShell } from "@/components/storefront/storefront-shell";
import {
  getAllProducts,
  getProductByHandle,
  getRelatedProducts,
  storeInfo,
} from "@/lib/storefront";

interface ProductRouteProps {
  params: Promise<{
    handle: string;
  }>;
}

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({
    handle: product.handle,
  }));
}

export async function generateMetadata({
  params,
}: ProductRouteProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProductByHandle(resolvedParams.handle);

  if (!product) {
    return {};
  }

  return {
    title: `${product.title} | ${storeInfo.name}`,
    description: product.description || product.excerpt,
  };
}

export default async function ProductRoute({ params }: ProductRouteProps) {
  const resolvedParams = await params;
  const product = await getProductByHandle(resolvedParams.handle);

  if (!product) {
    notFound();
  }

  const [allProducts, relatedProducts] = await Promise.all([
    getAllProducts(),
    getRelatedProducts(product),
  ]);

  return (
    <StorefrontShell
      products={allProducts}
      announcement={`Selected piece · ${product.title} · ${product.priceLabel}`}
    >
      <ProductPage product={product} relatedProducts={relatedProducts} />
    </StorefrontShell>
  );
}
