"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { CollectionDefinition } from "@/lib/storefront/catalog";

import { useCart } from "./cart-provider";

interface SearchItem {
  handle: string;
  title: string;
  priceLabel: string;
  imageUrl: string | null;
  collectionTitle: string;
}

export function HeaderClient({
  collections,
  searchItems,
}: {
  collections: CollectionDefinition[];
  searchItems: SearchItem[];
}) {
  const { itemCount } = useCart();
  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase();

    if (trimmedQuery.length === 0) {
      return searchItems.slice(0, 8);
    }

    return searchItems
      .filter((item) => {
        return (
          item.title.toLowerCase().includes(trimmedQuery) ||
          item.collectionTitle.toLowerCase().includes(trimmedQuery)
        );
      })
      .slice(0, 10);
  }, [query, searchItems]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(10,10,15,0.74)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-[var(--color-amethyst)]/40 hover:bg-white/10 md:hidden"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation"
            >
              ☰
            </button>
            <Link href="/" className="group flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(212,168,83,0.45),transparent_45%),rgba(255,255,255,0.03)] text-[var(--color-gold)] shadow-[0_0_40px_rgba(124,58,237,0.14)] transition group-hover:scale-[1.02]">
                ✦
              </div>
              <div>
                <p className="font-heading text-2xl leading-none text-white">
                  Honeypot
                </p>
                <p className="text-[10px] uppercase tracking-[0.34em] text-white/50">
                  Las Vegas
                </p>
              </div>
            </Link>
          </div>

          <nav className="hidden items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-white/62 lg:flex">
            {collections.slice(0, 6).map((collection) => (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="transition hover:text-[var(--color-gold)]"
              >
                {collection.title}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-[11px] uppercase tracking-[0.18em] text-white/78 transition hover:border-[var(--color-amethyst)]/40 hover:bg-white/10"
              onClick={() => setIsSearchOpen(true)}
            >
              Search
            </button>
            <Link
              href="/cart"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-[11px] uppercase tracking-[0.18em] text-white transition hover:border-[var(--color-gold)]/40 hover:bg-white/10"
              aria-label={`Cart with ${itemCount} items`}
            >
              Cart
              <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-[var(--color-gold)] px-2 py-1 text-[10px] font-semibold text-[var(--color-bg-app)]">
                {itemCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <div className="fixed inset-0 z-[60] bg-[rgba(10,10,15,0.85)] backdrop-blur-xl md:hidden">
          <div className="flex h-full flex-col bg-[linear-gradient(180deg,rgba(20,20,25,0.98),rgba(10,10,15,0.98))] p-6">
            <div className="flex items-center justify-between">
              <p className="font-heading text-3xl text-white">Browse</p>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation"
              >
                ✕
              </button>
            </div>
            <div className="mt-8 grid gap-3">
              {collections.map((collection) => (
                <Link
                  key={collection.slug}
                  href={`/collections/${collection.slug}`}
                  className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 text-sm uppercase tracking-[0.2em] text-white/80"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {collection.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {isSearchOpen ? (
        <div className="fixed inset-0 z-[70] bg-[rgba(10,10,15,0.9)] px-4 py-6 backdrop-blur-xl sm:px-6">
          <div className="mx-auto max-w-3xl rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.98),rgba(10,10,15,0.98))] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
                  Search the inventory
                </p>
                <h2 className="font-heading text-4xl text-white">
                  Find a stone or ritual tool fast.
                </h2>
              </div>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
              >
                ✕
              </button>
            </div>

            <label className="mt-6 block">
              <span className="sr-only">Search products</span>
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search amethyst, candles, herbs, books..."
                className="w-full rounded-full border border-white/10 bg-[rgba(255,255,255,0.05)] px-5 py-4 text-base text-white outline-none transition placeholder:text-white/35 focus:border-[var(--color-amethyst)]/50"
              />
            </label>

            <div className="mt-6 grid gap-3">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <Link
                    key={item.handle}
                    href={`/products/${item.handle}`}
                    className="flex items-center gap-4 rounded-[24px] border border-white/10 bg-white/5 p-3 transition hover:border-[var(--color-gold)]/35 hover:bg-white/8"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-[18px] border border-white/10 bg-black/30">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-heading text-[1.6rem] text-white">
                        {item.title}
                      </p>
                      <p className="text-xs uppercase tracking-[0.24em] text-white/48">
                        {item.collectionTitle}
                      </p>
                    </div>
                    <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-gold)]">
                      {item.priceLabel}
                    </p>
                  </Link>
                ))
              ) : (
                <div className="rounded-[24px] border border-dashed border-white/10 bg-white/4 p-6 text-center">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--color-gold)]">
                    {query.trim().length > 0 ? "No matches" : "Ready to search"}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/62">
                    {query.trim().length > 0
                      ? "Try a collection name like candles, herbs, or bracelets."
                      : "Search by stone, ritual oil, candle, herb, or collection."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
