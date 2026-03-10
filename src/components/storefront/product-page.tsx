import Image from "next/image";
import Link from "next/link";

import {
  getPrimaryCollectionDefinition,
  type StorefrontProduct,
} from "@/lib/storefront";

import { AddToCartButton } from "./add-to-cart-button";
import { ProductCard } from "./product-card";

export function ProductPage({
  product,
  relatedProducts,
}: {
  product: StorefrontProduct;
  relatedProducts: StorefrontProduct[];
}) {
  const collection = getPrimaryCollectionDefinition(product);

  return (
    <main>
      <section className="border-b border-white/8">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/46">
            <Link href="/" className="transition hover:text-[var(--color-gold)]">
              Home
            </Link>
            <span>/</span>
            {collection ? (
              <>
                <Link
                  href={`/collections/${collection.slug}`}
                  className="transition hover:text-[var(--color-gold)]"
                >
                  {collection.title}
                </Link>
                <span>/</span>
              </>
            ) : null}
            <span className="text-white/72">{product.title}</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="surface-panel overflow-hidden rounded-[34px]">
              <div className="relative aspect-[4/4.4] bg-[linear-gradient(180deg,rgba(248,237,214,0.98),rgba(221,200,158,0.92))]">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    className="object-contain p-4 sm:p-6"
                    sizes="(max-width: 1024px) 100vw, 54vw"
                    priority
                  />
                ) : null}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.38),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.14),transparent_24%)]" />
              </div>
              {product.imageUrls.length > 1 ? (
                <div className="grid grid-cols-4 gap-px border-t border-white/8 bg-white/8">
                  {product.imageUrls.slice(0, 4).map((imageUrl) => (
                    <div
                      key={imageUrl}
                      className="relative aspect-square overflow-hidden bg-[linear-gradient(180deg,rgba(246,234,205,0.96),rgba(221,200,158,0.92))]"
                    >
                      <Image
                        src={imageUrl}
                        alt={product.title}
                        fill
                        className="object-contain p-2"
                        sizes="25vw"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="space-y-6 lg:pt-4">
              <div className="space-y-4">
                {collection ? <p className="eyebrow-label">{collection.eyebrow}</p> : null}
                <h1 className="font-heading text-[clamp(2.4rem,4.8vw,4.1rem)] leading-[0.95] text-white">
                  {product.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="rounded-full border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[var(--color-gold)]">
                    {product.priceLabel}
                  </p>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/74">
                    {product.productType || collection?.title || "Product"}
                  </span>
                </div>
                <p className="max-w-[60ch] text-base leading-8 text-white/68">
                  {product.description || product.excerpt}
                </p>
              </div>

              <aside className="surface-panel rounded-[30px] p-6 lg:sticky lg:top-28">
                <div className="grid gap-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <article className="rounded-[20px] border border-white/8 bg-black/15 p-4">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                        Collection
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/72">
                        {collection ? collection.title : "Featured product"}
                      </p>
                    </article>
                    <article className="rounded-[20px] border border-white/8 bg-black/15 p-4">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                        Vendor
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/72">
                        {product.vendor}
                      </p>
                    </article>
                  </div>
                  <article className="rounded-[20px] border border-white/8 bg-black/15 p-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                      Store note
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/72">
                      {collection?.spotlight ??
                        "A hand-selected piece from the Honeypot Las Vegas storefront."}
                    </p>
                  </article>
                  <AddToCartButton
                    fullWidth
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
              </aside>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl space-y-3">
            <p className="eyebrow-label">Related pieces</p>
            <h2 className="font-heading text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[0.98] text-white">
              More from this part of the shop.
            </h2>
            <p className="text-base leading-8 text-white/64">
              Related inventory should feel like a continuation shelf, not a hard
              drop into another wall of generic cards.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.handle} product={relatedProduct} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
