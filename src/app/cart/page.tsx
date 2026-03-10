import type { Metadata } from "next";

import { CartPage } from "@/components/storefront/cart-page";
import { StorefrontShell } from "@/components/storefront/storefront-shell";
import { featuredHomeHandles, getAllProducts, getFeaturedProducts } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "Cart | Honeypot Las Vegas",
  description: "Review the pieces you have selected before continuing to checkout.",
};

export default async function CartRoute() {
  const [allProducts, featuredProducts] = await Promise.all([
    getAllProducts(),
    getFeaturedProducts(featuredHomeHandles),
  ]);

  return (
    <StorefrontShell
      products={allProducts}
      announcement="Review your selected pieces before checkout."
    >
      <CartPage recommendedProducts={featuredProducts.slice(0, 4)} />
    </StorefrontShell>
  );
}
