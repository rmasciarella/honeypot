"use client";

import Image from "next/image";
import Link from "next/link";

import type { StorefrontProduct } from "@/lib/storefront";

import { CheckoutButton } from "./checkout-button";
import { ProductCard } from "./product-card";
import { useCart } from "./cart-provider";

function formatSubtotal(priceCents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: priceCents % 100 === 0 ? 0 : 2,
  }).format(priceCents / 100);
}

export function CartPage({
  recommendedProducts,
}: {
  recommendedProducts: StorefrontProduct[];
}) {
  const { items, subtotalCents, updateQuantity, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <section className="rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.96),rgba(10,10,15,0.98))] p-8 sm:p-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
            Cart
          </p>
          <h1 className="mt-4 font-heading text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] text-white">
            Your cart deserves better than a generic empty state.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
            The current Shopify cart is bare. This version keeps the path simple but
            adds enough editorial tone to make browsing feel continuous.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/collections/all"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-gold)] px-7 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-bg-app)]"
            >
              Shop all products
            </Link>
            <Link
              href="/collections/bracelet"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm uppercase tracking-[0.2em] text-white"
            >
              Start with bracelets
            </Link>
          </div>
        </section>

        <section className="mt-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
              Suggested start
            </p>
            <h2 className="font-heading text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] text-white">
              A few strong entry points.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr,0.38fr]">
        <section className="space-y-5">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
              Cart
            </p>
            <h1 className="font-heading text-[clamp(3rem,7vw,5rem)] leading-[0.9] text-white">
              Cart built for actual browsing momentum.
            </h1>
          </div>

          <div className="grid gap-4">
            {items.map((item) => (
              <article
                key={item.handle}
                className="grid gap-4 rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.95),rgba(10,10,15,0.98))] p-4 sm:grid-cols-[120px,1fr]"
              >
                <div className="relative aspect-square overflow-hidden rounded-[22px] border border-white/10 bg-white/5">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="120px"
                    />
                  ) : null}
                </div>
                <div className="flex flex-col justify-between gap-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <Link href={`/products/${item.handle}`}>
                        <h2 className="font-heading text-3xl text-white">
                          {item.title}
                        </h2>
                      </Link>
                      <p className="text-xs uppercase tracking-[0.24em] text-white/46">
                        {item.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-xs uppercase tracking-[0.18em] text-white/72"
                      onClick={() => removeItem(item.handle)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
                      onClick={() => updateQuantity(item.handle, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      −
                    </button>
                    <span className="inline-flex min-h-11 min-w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm uppercase tracking-[0.18em] text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
                      onClick={() => updateQuantity(item.handle, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.96),rgba(10,10,15,0.98))] p-6 lg:sticky lg:top-28">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
            Summary
          </p>
          <div className="mt-5 space-y-4 text-sm leading-7 text-white/68">
            <div className="flex items-center justify-between gap-4">
              <span>Subtotal</span>
              <span className="text-white">{formatSubtotal(subtotalCents)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Pickup</span>
              <span className="text-white">Calculated next</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Shipping</span>
              <span className="text-white">Checkout flow pending</span>
            </div>
          </div>
          <CheckoutButton />
          <button
            type="button"
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 text-sm uppercase tracking-[0.2em] text-white"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </aside>
      </div>
    </main>
  );
}
