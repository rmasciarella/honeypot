import Link from "next/link";

import type { CollectionDefinition, StorefrontProduct } from "@/lib/storefront";

import { ProductCard } from "./product-card";

export function CollectionPage({
  collection,
  products,
}: {
  collection: CollectionDefinition;
  products: StorefrontProduct[];
}) {
  const featuredProducts = products.slice(0, 3);

  return (
    <main>
      <section className="border-b border-white/8">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[34px] border border-white/8 bg-[rgba(255,255,255,0.03)]">
            <div className="relative grid gap-0 lg:grid-cols-[1.08fr,0.92fr]">
              <div className="absolute inset-0 opacity-95" style={{ background: collection.accent }} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,11,16,0.15),rgba(12,11,16,0.96))]" />

              <div className="relative space-y-6 p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/52">
                  <Link href="/" className="transition hover:text-[var(--color-gold)]">
                    Home
                  </Link>
                  <span>/</span>
                  <span className="text-white/72">{collection.title}</span>
                </div>
                <div className="space-y-4">
                  <p className="eyebrow-label">{collection.eyebrow}</p>
                  <h1 className="font-heading text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[0.95] text-white">
                    {collection.title}
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-white/72">
                    {collection.blurb}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white/78">
                    {products.length} active products
                  </span>
                  <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white/78">
                    Live store inventory
                  </span>
                </div>
              </div>

              <div className="relative grid gap-px border-t border-white/8 bg-white/8 lg:border-t-0 lg:border-l">
                <article className="bg-[rgba(10,10,15,0.72)] p-6">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                    Collection note
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    {collection.spotlight}
                  </p>
                </article>
                <article className="bg-[rgba(10,10,15,0.72)] p-6">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                    First picks
                  </p>
                  <div className="mt-4 space-y-3">
                    {featuredProducts.map((product) => (
                      <Link
                        key={product.handle}
                        href={`/products/${product.handle}`}
                        className="flex items-center justify-between gap-4 rounded-[18px] border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/76 transition hover:border-[var(--color-gold)]/30 hover:bg-white/10"
                      >
                        <span>{product.title}</span>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-gold)]">
                          {product.priceLabel}
                        </span>
                      </Link>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow-label">Browse collection</p>
            <h2 className="mt-2 font-heading text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              Every available piece in {collection.title.toLowerCase()}.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/62">
            The previous layout made every card compete at once. This grid reduces
            noise, keeps prices legible, and gives the image stage more space.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.handle}
              product={product}
              showCollection={collection.slug === "all"}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
