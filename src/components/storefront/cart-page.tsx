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
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="surface-panel rounded-[34px] p-8 sm:p-10">
          <p className="eyebrow-label">Cart</p>
          <h1 className="mt-4 max-w-4xl font-heading text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[0.96] text-white">
            The cart is empty, but the route should still feel like part of the
            store.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
            Instead of a dead-end empty state, this version keeps momentum with clear
            collection links and a compact recommendation shelf.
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

        <section className="mt-14">
          <div className="mb-8 max-w-3xl space-y-3">
            <p className="eyebrow-label">Suggested start</p>
            <h2 className="font-heading text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[0.98] text-white">
              A few good first choices.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="eyebrow-label">Cart</p>
          <h1 className="font-heading text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[0.96] text-white">
            Review your selections.
          </h1>
        </div>
        <p className="max-w-xl text-sm leading-7 text-white/62">
          The cart should feel calm and readable: image, title, quantity, subtotal,
          then a clean handoff into checkout.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr,0.42fr]">
        <section className="space-y-4">
          {items.map((item) => (
            <article
              key={item.handle}
              className="surface-panel grid gap-5 rounded-[30px] p-4 sm:grid-cols-[140px,1fr]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[22px] border border-white/8 bg-[linear-gradient(180deg,rgba(246,234,205,0.98),rgba(221,200,158,0.92))]">
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                ) : null}
              </div>
              <div className="flex flex-col justify-between gap-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2">
                    <Link href={`/products/${item.handle}`}>
                      <h2 className="font-heading text-[clamp(1.5rem,2vw,2.1rem)] leading-[1] text-white">
                        {item.title}
                      </h2>
                    </Link>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                      {item.priceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-[11px] uppercase tracking-[0.18em] text-white/72"
                    onClick={() => removeItem(item.handle)}
                  >
                    Remove
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
                      onClick={() => updateQuantity(item.handle, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      −
                    </button>
                    <span className="inline-flex min-h-11 min-w-16 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm uppercase tracking-[0.18em] text-white">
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
                  <p className="text-sm uppercase tracking-[0.18em] text-white/62">
                    {(item.quantity * item.priceCents / 100).toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: item.priceCents % 100 === 0 ? 0 : 2,
                    })}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <aside className="surface-panel h-fit rounded-[30px] p-6 lg:sticky lg:top-28">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--color-gold)]">
            Summary
          </p>
          <h2 className="mt-3 font-heading text-4xl text-white">Checkout</h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-white/68">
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
              <span className="text-white">Shown by Stripe</span>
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
