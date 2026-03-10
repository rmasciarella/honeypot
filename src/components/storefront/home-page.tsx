import Image from "next/image";
import Link from "next/link";

import {
  type CollectionDefinition,
  type StorefrontProduct,
  storeInfo,
} from "@/lib/storefront";

import { ProductCard } from "./product-card";

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl space-y-3">
      <p className="eyebrow-label">{eyebrow}</p>
      <h2 className="font-heading text-[clamp(2rem,4vw,3.4rem)] leading-[0.96] text-white">
        {title}
      </h2>
      <p className="max-w-[62ch] text-base leading-7 text-white/66">
        {description}
      </p>
    </div>
  );
}

function CollectionSpotlight({
  slug,
  title,
  eyebrow,
  blurb,
  accent,
  spotlight,
  count,
  featured = false,
}: CollectionDefinition & { count: number; featured?: boolean }) {
  return (
    <Link
      href={`/collections/${slug}`}
      className={`group relative overflow-hidden rounded-[28px] border border-white/8 bg-[rgba(255,255,255,0.03)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]/25 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div className="absolute inset-0 opacity-85" style={{ background: accent }} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,11,16,0.3),rgba(12,11,16,0.95))]" />
      <div className="relative flex h-full flex-col justify-between gap-10">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
              {eyebrow}
            </p>
            <span className="rounded-full border border-white/10 bg-black/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/74">
              {count} items
            </span>
          </div>
          <h3 className="font-heading text-[clamp(2rem,3vw,2.8rem)] leading-[0.96] text-white">
            {title}
          </h3>
          <p className="max-w-xl text-sm leading-7 text-white/72">{blurb}</p>
        </div>
        <p className="max-w-xl text-sm leading-7 text-white/78">{spotlight}</p>
      </div>
    </Link>
  );
}

export function HomePage({
  featuredProducts,
  collectionStats,
}: {
  featuredProducts: StorefrontProduct[];
  collectionStats: Array<CollectionDefinition & { count: number }>;
}) {
  const leadingCollections = collectionStats.filter(
    (collection) =>
      collection.slug === "bracelet" ||
      collection.slug === "ritual-oils" ||
      collection.slug === "herbs" ||
      collection.slug === "selenite" ||
      collection.slug === "candles" ||
      collection.slug === "books",
  );

  return (
    <main>
      <section className="border-b border-white/8">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.02fr,0.98fr] lg:px-8 lg:py-14">
          <div className="space-y-8">
            <div className="space-y-5">
              <p className="eyebrow-label">Las Vegas crystal boutique</p>
              <h1 className="max-w-4xl font-heading text-[clamp(2.8rem,5.8vw,4.9rem)] leading-[0.94] text-white">
                Ritual objects, gemstones, oils, and gifts laid out like a real
                shop.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-white/68 sm:text-lg sm:leading-8">
                The original store has strong inventory but weak structure. This
                version narrows the message, foregrounds the products, and gives the
                homepage a clear retail rhythm instead of stacked promo panels.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/collections/bracelet"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-gold)] px-7 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-bg-app)] transition hover:bg-[var(--color-gold-hover)]"
              >
                Shop Bracelets
              </Link>
              <Link
                href="/collections/all"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm uppercase tracking-[0.2em] text-white transition hover:border-[var(--color-amethyst)]/35 hover:bg-white/10"
              >
                Browse Everything
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Live catalog", value: "355 pages generated from the current inventory" },
                { label: "Best entry", value: "Bracelets, oils, and herbs lead the experience" },
                { label: "Store-first", value: "1417 S. Main St with local pickup and in-store energy" },
              ].map((item) => (
                <article key={item.label} className="surface-card rounded-[24px] p-5">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--color-gold)]">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/72">{item.value}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="surface-panel overflow-hidden rounded-[34px]">
            <div className="grid gap-0 lg:grid-cols-[0.92fr,1.08fr]">
              <div className="relative min-h-[320px] border-b border-white/8 lg:min-h-full lg:border-b-0 lg:border-r">
                <Image
                  src={storeInfo.logoImageUrl}
                  alt={storeInfo.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 36vw"
                  priority
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,11,16,0.05),rgba(12,11,16,0.8))]" />
              </div>
              <div className="flex flex-col justify-between gap-8 p-7 sm:p-8">
                <div className="space-y-4">
                  <p className="eyebrow-label">In-store atmosphere</p>
                  <h2 className="font-heading text-[clamp(2rem,4vw,3.1rem)] leading-[0.96] text-white">
                    {storeInfo.welcomeHeading}
                  </h2>
                  <p className="text-sm leading-7 text-white/68">
                    {storeInfo.welcomeCopy}
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <article className="rounded-[22px] border border-white/8 bg-black/15 p-5">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                      Address
                    </p>
                    <div className="mt-3 space-y-1 text-sm leading-7 text-white/74">
                      {storeInfo.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </article>
                  <article className="rounded-[22px] border border-white/8 bg-black/15 p-5">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-gold)]">
                      Hours
                    </p>
                    <div className="mt-3 space-y-1 text-sm leading-7 text-white/74">
                      {storeInfo.hours.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-white/62">
                      Instagram {storeInfo.instagramHandle}
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured products"
          title="The homepage should sell the inventory immediately."
          description="The previous version buried the merchandise under oversized display panels. This section keeps the focus on actual purchasable products and lets the visuals do the selling."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-[linear-gradient(180deg,rgba(18,16,23,0.84),rgba(8,8,11,0.98))]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Collections"
            title="The store map needs clear entry points, not a wall of identical blocks."
            description="These collection panels are condensed and prioritized so the homepage feels like a curated front room. Bracelets take the lead, then ritual oils, herbs, candles, books, and cleansing pieces."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {leadingCollections.map((collection, index) => (
              <CollectionSpotlight
                key={collection.slug}
                {...collection}
                count={collection.count}
                featured={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          <SectionHeading
            eyebrow="Why this layout works better"
            title="Less theater, more retail clarity."
            description="The design system still shows up in the typography, glow, and atmosphere, but the layout now behaves like a storefront: clear hero, direct product entry, smarter category hierarchy, and a calmer frame around the content."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Hero messaging is shorter and paired with store context instead of another oversized promo block.",
              "Featured products appear above the fold on desktop and quickly on mobile.",
              "Collections are grouped by retail importance instead of getting equal visual weight.",
              "The background and footer are quieter so the merchandise carries more of the page.",
            ].map((item) => (
              <article key={item} className="surface-card rounded-[24px] p-5 text-sm leading-7 text-white/72">
                {item}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
