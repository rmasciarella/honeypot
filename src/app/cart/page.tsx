import type { Metadata } from "next";

import { CartPage } from "@/components/storefront/cart-page";
import { StorefrontShell } from "@/components/storefront/storefront-shell";
import { featuredHomeHandles, getAllProducts, getFeaturedProducts } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "Cart | Honeypot Las Vegas",
  description: "Modern cart experience for the Honeypot Las Vegas storefront rebuild.",
};

export default async function CartRoute() {
  const [allProducts, featuredProducts] = await Promise.all([
    getAllProducts(),
    getFeaturedProducts(featuredHomeHandles),
  ]);

  return (
    <StorefrontShell
      products={allProducts}
      announcement="Cart rebuilt with better browsing continuity and cleaner review states."
    >
      <CartPage recommendedProducts={featuredProducts.slice(0, 4)} />
    </StorefrontShell>
  );
}
