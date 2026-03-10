import type { ReactNode } from "react";
import Link from "next/link";

import {
  getCategoryNavigation,
  getSearchIndex,
  type StorefrontProduct,
  storeInfo,
} from "@/lib/storefront";

import { HeaderClient } from "./header-client";

export function StorefrontShell({
  children,
  products,
  announcement = storeInfo.announcement,
}: {
  children: ReactNode;
  products: StorefrontProduct[];
  announcement?: string;
}) {
  const navigation = getCategoryNavigation();
  const searchItems = getSearchIndex(products);

  return (
    <div className="min-h-screen bg-[var(--color-bg-app)] text-[var(--color-text-primary)]">
      <div className="border-b border-white/8 bg-[linear-gradient(90deg,rgba(31,24,41,0.94),rgba(63,40,89,0.92),rgba(31,24,41,0.94))] px-4 py-3 text-center text-[11px] uppercase tracking-[0.28em] text-white/78 sm:text-xs">
        {announcement}
      </div>
      <HeaderClient collections={navigation} searchItems={searchItems} />
      {children}
      <footer className="border-t border-white/8 bg-[linear-gradient(180deg,rgba(13,12,17,0.98),rgba(8,8,11,1))]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr,0.7fr,0.85fr,0.85fr] lg:px-8">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--color-gold)]">
                Honeypot Las Vegas
              </p>
              <p className="font-heading text-4xl leading-none text-white">
                A cleaner storefront for ritual goods, gifts, and stones.
              </p>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/62">
              Built around the live catalog, but laid out like a real boutique:
              faster entry into collections, clearer product focus, and better flow
              between browsing and checkout.
            </p>
          </div>
          <div className="space-y-4 text-sm leading-7 text-white/64">
            <p className="font-heading text-2xl text-white">Browse</p>
            {navigation.slice(0, 6).map((collection) => (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="block transition hover:text-[var(--color-gold)]"
              >
                {collection.title}
              </Link>
            ))}
          </div>
          <div className="space-y-4 text-sm leading-7 text-white/64">
            <p className="font-heading text-2xl text-white">Visit</p>
            {storeInfo.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {storeInfo.hours.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="space-y-4 text-sm leading-7 text-white/64">
            <p className="font-heading text-2xl text-white">Contact</p>
            <p>Instagram {storeInfo.instagramHandle}</p>
            <p>In-store browsing and local pickup remain part of the experience.</p>
            <p>Secure checkout is now wired through Stripe-hosted checkout.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
