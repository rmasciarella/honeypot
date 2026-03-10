import type { Metadata } from "next";
import Link from "next/link";

import { StorefrontShell } from "@/components/storefront/storefront-shell";
import { getAllProducts } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "Checkout Cancelled | Honeypot Las Vegas",
  description: "Checkout cancellation state for the Honeypot Las Vegas storefront.",
};

export default async function CheckoutCancelledPage() {
  const allProducts = await getAllProducts();

  return (
    <StorefrontShell
      products={allProducts}
      announcement="Stripe checkout was cancelled before payment confirmation."
    >
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <section className="rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.96),rgba(10,10,15,0.98))] p-8 sm:p-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
            Checkout cancelled
          </p>
          <h1 className="mt-4 font-heading text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] text-white">
            Your cart is still waiting.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
            No payment was captured. You can return to the cart or keep browsing the
            catalog without losing the current selection.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/cart"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-gold)] px-7 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-bg-app)]"
            >
              Return to Cart
            </Link>
            <Link
              href="/collections/all"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm uppercase tracking-[0.2em] text-white"
            >
              Keep Browsing
            </Link>
          </div>
        </section>
      </main>
    </StorefrontShell>
  );
}
