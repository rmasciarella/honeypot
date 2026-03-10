import type { CollectionDefinition, StorefrontProduct } from "@/lib/storefront";

import { ProductCard } from "./product-card";

export function CollectionPage({
  collection,
  products,
}: {
  collection: CollectionDefinition;
  products: StorefrontProduct[];
}) {
  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 opacity-95"
          style={{ background: collection.accent }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,15,0.82),rgba(10,10,15,0.96))]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
            {collection.eyebrow}
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
            <div className="space-y-5">
              <h1 className="font-heading text-[clamp(3.4rem,8vw,6.4rem)] leading-[0.88] text-white">
                {collection.title}
              </h1>
              <p className="max-w-[60ch] text-base leading-8 text-white/72">
                {collection.blurb}
              </p>
            </div>
            <div className="rounded-[30px] border border-white/10 bg-[rgba(255,255,255,0.05)] p-6">
              <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
                Collection focus
              </p>
              <p className="mt-4 text-base leading-8 text-white/70">
                {collection.spotlight}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/74">
                  {products.length} active products
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/74">
                  Real Shopify inventory
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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
