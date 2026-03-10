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
      <section className="border-b border-white/10 bg-[linear-gradient(180deg,#0A0A0F_0%,#17111E_42%,#0A0A0F_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.26em] text-white/45">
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

          <div className="grid gap-10 lg:grid-cols-[1fr,0.9fr]">
            <div className="space-y-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.95),rgba(10,10,15,0.98))] shadow-[0_30px_120px_rgba(0,0,0,0.32)]">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                ) : null}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,transparent,rgba(10,10,15,0.82))]" />
              </div>
              {product.imageUrls.length > 1 ? (
                <div className="grid grid-cols-4 gap-3">
                  {product.imageUrls.slice(0, 4).map((imageUrl) => (
                    <div
                      key={imageUrl}
                      className="relative aspect-square overflow-hidden rounded-[18px] border border-white/10 bg-white/5"
                    >
                      <Image
                        src={imageUrl}
                        alt={product.title}
                        fill
                        className="object-cover"
                        sizes="25vw"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="space-y-7">
              <div className="space-y-4">
                {collection ? (
                  <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
                    {collection.eyebrow}
                  </p>
                ) : null}
                <h1 className="font-heading text-[clamp(3.2rem,7vw,5.6rem)] leading-[0.9] text-white">
                  {product.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4">
                  <p className="text-xl uppercase tracking-[0.22em] text-[var(--color-gold)]">
                    {product.priceLabel}
                  </p>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/74">
                    {product.productType || collection?.title || "Product"}
                  </span>
                </div>
                <p className="max-w-[62ch] text-base leading-8 text-white/70">
                  {product.description || product.excerpt}
                </p>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-[rgba(255,255,255,0.04)] p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
                      Store note
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/68">
                      {collection?.spotlight ??
                        "A hand-selected item from the Honeypot Las Vegas storefront."}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
                      Vendor
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/68">
                      {product.vendor}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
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
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
              Related pieces
            </p>
            <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] leading-[0.95] text-white">
              More from this part of the shop.
            </h2>
            <p className="text-base leading-8 text-white/68">
              The original storefront only gives you a simple next click. This build
              turns related inventory into a deliberate continuation path.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.handle} product={relatedProduct} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
