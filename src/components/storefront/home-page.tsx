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
    <div className="max-w-3xl space-y-4">
      <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
        {eyebrow}
      </p>
      <h2 className="font-heading text-[clamp(2.5rem,6vw,4.6rem)] leading-[0.95] text-white">
        {title}
      </h2>
      <p className="max-w-[65ch] text-base leading-8 text-white/68">
        {description}
      </p>
    </div>
  );
}

export function HomePage({
  featuredProducts,
  collectionStats,
}: {
  featuredProducts: StorefrontProduct[];
  collectionStats: Array<CollectionDefinition & { count: number }>;
}) {
  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.24),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(212,168,83,0.18),transparent_26%),linear-gradient(180deg,#0a0a0f_0%,#181121_46%,#0a0a0f_100%)]" />
        <div className="absolute left-[8%] top-16 h-52 w-52 rounded-full bg-[rgba(124,58,237,0.14)] blur-[120px]" />
        <div className="absolute bottom-10 right-[10%] h-64 w-64 rounded-full bg-[rgba(212,168,83,0.12)] blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr,0.95fr] lg:px-8 lg:py-28">
          <div className="space-y-8">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-[0.36em] text-white/56">
                Modern Next.js Rebuild
              </p>
              <h1 className="max-w-5xl font-heading text-[clamp(4rem,11vw,8.5rem)] leading-[0.86] text-white">
                {storeInfo.heroTitle}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/72">
                {storeInfo.heroSubtitle}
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
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm uppercase tracking-[0.2em] text-white transition hover:border-[var(--color-amethyst)]/40 hover:bg-white/10"
              >
                Browse All
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                "Real inventory sourced from the existing Shopify storefront",
                "Collection-first merchandising instead of a generic theme shell",
                "Cart, search, and mobile browsing rebuilt with proper interaction design",
              ].map((item, index) => (
                <article
                  key={item}
                  className="rounded-[24px] border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/70"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  {item}
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.95),rgba(10,10,15,0.98))] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
            <div className="grid gap-5 sm:grid-cols-[0.75fr,1fr]">
              <div className="relative min-h-[300px] overflow-hidden rounded-[26px] border border-white/10 bg-black/20">
                <Image
                  src={storeInfo.logoImageUrl}
                  alt={storeInfo.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 280px"
                  priority
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(10,10,15,0.8))]" />
              </div>
              <div className="space-y-5 rounded-[26px] border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
                  Current store DNA
                </p>
                <h2 className="font-heading text-4xl text-white">
                  {storeInfo.welcomeHeading}
                </h2>
                <p className="text-sm leading-7 text-white/66">
                  {storeInfo.welcomeCopy}
                </p>
                <div className="grid gap-3 pt-3 text-sm text-white/70">
                  {storeInfo.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  {storeInfo.hours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p>Instagram {storeInfo.instagramHandle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured on the existing homepage"
          title="Bracelets lead the storefront, so the rebuild makes them feel intentional."
          description="The current homepage spotlights bracelets and a welcome message. This version keeps that structure but turns it into a stronger merchandise story, with real product images, cleaner hierarchy, and faster paths into detail pages."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[linear-gradient(180deg,rgba(14,14,18,0.96),rgba(8,8,12,0.98))]">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Collections"
            title="The full site map, merchandised like a real store instead of a left-behind theme."
            description="The Shopify site currently exposes one homepage, a set of collection pages, product details, and a cart. This redesign rebuilds that exact shape while giving each collection clearer character and inventory context."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {collectionStats.map((collection) => (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.94),rgba(10,10,15,0.98))] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-amethyst)]/35"
              >
                <div
                  className="absolute inset-0 opacity-90 transition duration-500 group-hover:scale-[1.02]"
                  style={{ background: collection.accent }}
                />
                <div className="relative space-y-4">
                  <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
                    {collection.eyebrow}
                  </p>
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="font-heading text-4xl text-white">
                      {collection.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/58">
                      {collection.count} items
                    </p>
                  </div>
                  <p className="text-sm leading-7 text-white/66">{collection.blurb}</p>
                  <p className="text-sm leading-7 text-white/76">{collection.spotlight}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[0.95fr,1.05fr] lg:px-8">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
            Visit the shop
          </p>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] text-white">
            The physical store matters, so the new site sells the place too.
          </h2>
          <p className="max-w-[65ch] text-base leading-8 text-white/68">
            The Shopify homepage already includes the real address and operating
            hours. The new build treats that as part of the brand story rather than
            burying it inside a default map section.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "Location",
              body: storeInfo.addressLines.join(", "),
            },
            {
              title: "Hours",
              body: storeInfo.hours.join(" · "),
            },
            {
              title: "Instagram",
              body: storeInfo.instagramHandle,
            },
            {
              title: "Next upgrade",
              body: "Newsletter capture, checkout integration, and richer product storytelling.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-[26px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.18)]"
            >
              <h3 className="font-heading text-3xl text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/66">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
