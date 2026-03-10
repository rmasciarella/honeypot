import type { ReactNode } from "react";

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
      <div className="border-b border-white/10 bg-[linear-gradient(90deg,rgba(124,58,237,0.22),rgba(212,168,83,0.16),rgba(124,58,237,0.22))] px-4 py-3 text-center text-xs uppercase tracking-[0.32em] text-white/88 sm:text-sm">
        {announcement}
      </div>
      <HeaderClient collections={navigation} searchItems={searchItems} />
      {children}
      <footer className="border-t border-white/10 bg-[rgba(12,12,16,0.98)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr,0.9fr,0.9fr] lg:px-8">
          <div className="space-y-4">
            <p className="font-heading text-4xl text-white">{storeInfo.name}</p>
            <p className="max-w-xl text-sm leading-7 text-white/66">
              A modern replacement for the current storefront, built around the real
              catalog and the richer dark-luxury design system.
            </p>
          </div>
          <div className="space-y-3 text-sm leading-7 text-white/64">
            <p className="font-heading text-2xl text-white">Visit</p>
            {storeInfo.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {storeInfo.hours.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="space-y-3 text-sm leading-7 text-white/64">
            <p className="font-heading text-2xl text-white">Contact</p>
            <p>Instagram {storeInfo.instagramHandle}</p>
            <p>In-store browsing and local pickup remain part of the experience.</p>
            <p>Newsletter capture and checkout wiring can plug into this shell next.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
