import { HomePage } from "@/components/storefront/home-page";
import { StorefrontShell } from "@/components/storefront/storefront-shell";
import {
  featuredHomeHandles,
  getAllProducts,
  getCollectionStats,
  getFeaturedProducts,
} from "@/lib/storefront";

export default async function Home() {
  const [allProducts, featuredProducts] = await Promise.all([
    getAllProducts(),
    getFeaturedProducts(featuredHomeHandles),
  ]);

  return (
    <StorefrontShell products={allProducts}>
      <HomePage
        featuredProducts={featuredProducts}
        collectionStats={getCollectionStats(allProducts)}
      />
    </StorefrontShell>
  );
}
