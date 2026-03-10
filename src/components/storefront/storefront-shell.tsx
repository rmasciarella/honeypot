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
  const instagramUrl = `https://www.instagram.com/${storeInfo.instagramHandle.replace(/^@/, "")}/`;
  const currentYear = new Date().getFullYear();
  const browseLeft = navigation.filter((_, index) => index % 2 === 0);
  const browseRight = navigation.filter((_, index) => index % 2 === 1);

  return (
    <div className="min-h-screen bg-[var(--color-bg-app)] text-[var(--color-text-primary)]">
      <div className="border-b border-white/8 bg-[linear-gradient(90deg,rgba(212,168,83,0.12),rgba(124,58,237,0.12))] px-4 py-3 text-center text-[11px] uppercase tracking-[0.14em] text-[var(--color-gold)]">
        {announcement}
      </div>

      <HeaderClient collections={navigation} searchItems={searchItems} />

      {children}

      <footer className="border-t border-white/8 bg-[linear-gradient(180deg,rgba(17,17,23,0.98),rgba(10,10,15,1))]">
        <div className="site-container py-16">
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            <div>
              <p className="eyebrow-label">Honeypot Las Vegas</p>
              <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3rem)] leading-[0.96] text-white">
                Hand-selected crystals and ritual objects from the Arts District storefront.
              </h2>
              <p className="mt-4 max-w-[32ch] text-sm leading-7 text-white/64">
                Built around the live catalog with better browsing, clearer product focus,
                and a direct path into checkout.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-2xl text-white">Browse</h3>
              <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 text-sm leading-7 text-white/64">
                <div className="grid gap-2">
                  {browseLeft.map((collection) => (
                    <Link
                      key={collection.slug}
                      href={`/collections/${collection.slug}`}
                      className="transition hover:text-[var(--color-amethyst-light)]"
                    >
                      {collection.title}
                    </Link>
                  ))}
                </div>
                <div className="grid gap-2">
                  {browseRight.map((collection) => (
                    <Link
                      key={collection.slug}
                      href={`/collections/${collection.slug}`}
                      className="transition hover:text-[var(--color-amethyst-light)]"
                    >
                      {collection.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-2xl text-white">Connect</h3>
              <div className="mt-4 space-y-2 text-sm leading-7 text-white/64">
                {storeInfo.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block transition hover:text-[var(--color-amethyst-light)]"
                >
                  Instagram {storeInfo.instagramHandle}
                </a>
                <Link href="/cart" className="block transition hover:text-[var(--color-amethyst-light)]">
                  View cart
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-2xl text-white">Hours</h3>
              <div className="mt-4 space-y-2 text-sm leading-7 text-white/64">
                {storeInfo.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="pt-2 text-[12px] uppercase tracking-[0.18em] text-white/38">
                  Secure checkout via Stripe
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/8 pt-6 text-[11px] uppercase tracking-[0.16em] text-white/42 xl:flex-row xl:items-center xl:justify-between">
            <p>{currentYear} Honeypot Las Vegas. All rights reserved.</p>
            <div className="flex flex-wrap gap-3">
              <span>Visa</span>
              <span>·</span>
              <span>Mastercard</span>
              <span>·</span>
              <span>Apple Pay</span>
              <span>·</span>
              <span>Shop Pay</span>
            </div>
            <p>{storeInfo.addressLines.join(", ")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
