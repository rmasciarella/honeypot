"use client";

import Image from "next/image";
import Link from "next/link";

import {
  getCollectionTitle,
  type StorefrontProduct,
} from "@/lib/storefront";

import { AddToCartButton } from "./add-to-cart-button";

function ProductVisual({ product }: { product: StorefrontProduct }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.94),rgba(10,10,15,0.98))]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(212,168,83,0.14),transparent_30%)]" />
      {product.imageUrl ? (
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 25vw"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_50%_75%,rgba(124,58,237,0.26),transparent_24%),rgba(8,8,12,0.55)]" />
      )}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(10,10,15,0.92))]" />
    </div>
  );
}

export function ProductCard({
  product,
  showCollection = false,
}: {
  product: StorefrontProduct;
  showCollection?: boolean;
}) {
  return (
    <article className="group rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.94),rgba(10,10,15,0.98))] p-4 shadow-[0_24px_90px_rgba(0,0,0,0.26)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-amethyst)]/35">
      <Link href={`/products/${product.handle}`} className="block">
        <ProductVisual product={product} />
      </Link>
      <div className="mt-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {showCollection ? (
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">
                {getCollectionTitle(product.primaryCollectionSlug)}
              </p>
            ) : null}
            <Link href={`/products/${product.handle}`}>
              <h3 className="font-heading text-3xl text-white">{product.title}</h3>
            </Link>
          </div>
          <p className="shrink-0 text-sm uppercase tracking-[0.22em] text-[var(--color-gold)]">
            {product.priceLabel}
          </p>
        </div>
        <p className="min-h-14 text-sm leading-7 text-white/66">{product.excerpt}</p>
        <div className="flex items-center gap-3">
          <Link
            href={`/products/${product.handle}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-sm uppercase tracking-[0.18em] text-white transition hover:border-[var(--color-amethyst)]/35 hover:bg-white/8"
          >
            View
          </Link>
          <AddToCartButton
            product={{
              handle: product.handle,
              title: product.title,
              priceCents: product.priceCents,
              priceLabel: product.priceLabel,
              imageUrl: product.imageUrl,
              collectionSlug: product.primaryCollectionSlug,
            }}
          />
        </div>
      </div>
    </article>
  );
}
