import Link from "next/link";

import { StorefrontShell } from "@/components/storefront/storefront-shell";
import { getAllProducts } from "@/lib/storefront";

export default async function NotFound() {
  const allProducts = await getAllProducts();

  return (
    <StorefrontShell products={allProducts}>
      <main className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <section className="rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.96),rgba(10,10,15,0.98))] p-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
            Not found
          </p>
          <h1 className="mt-4 font-heading text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] text-white">
            That path doesn&apos;t exist in the new storefront.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
            The current site is a tight inventory tree: homepage, collections,
            products, and cart. Start from one of those and keep moving.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-gold)] px-7 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-bg-app)]"
            >
              Go Home
            </Link>
            <Link
              href="/collections/all"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm uppercase tracking-[0.2em] text-white"
            >
              Browse All
            </Link>
          </div>
        </section>
      </main>
    </StorefrontShell>
  );
}
