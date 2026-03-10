"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import type { CollectionDefinition } from "@/lib/storefront/catalog";

import { useCart } from "./cart-provider";

interface SearchItem {
  handle: string;
  title: string;
  priceLabel: string;
  imageUrl: string | null;
  collectionTitle: string;
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 6h18" />
      <path d="M3 12h18" />
      <path d="M3 18h18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      .slice(0, 8);
  }, [query, searchItems]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition duration-300 ${
          isScrolled
            ? "border-white/8 bg-[rgba(10,10,15,0.9)] backdrop-blur-xl"
            : "border-white/6 bg-[rgba(10,10,15,0.72)] backdrop-blur-md"
        }`}
      >
        <div className="site-container">
          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3 lg:min-w-[210px]">
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open navigation"
              >
                <span className="h-5 w-5">
                  <MenuIcon />
                </span>
              </button>

              <Link href="/" className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(124,58,237,0.22),rgba(212,168,83,0.08))] text-[var(--color-amethyst-light)]">
                  <span className="h-5 w-5">
                    <StarIcon />
                  </span>
                </span>
                <span className="flex flex-col">
                  <span className="font-heading text-[1.75rem] leading-none text-white">
                    Honeypot
                  </span>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/46">
                    Las Vegas
                  </span>
                </span>
              </Link>
            </div>

            <nav className="hidden flex-1 items-center justify-center gap-7 text-[12px] font-medium uppercase tracking-[0.16em] text-white/68 lg:flex">
              {collections.slice(0, 6).map((collection) => (
                <Link
                  key={collection.slug}
                  href={`/collections/${collection.slug}`}
                  className="transition hover:text-[var(--color-amethyst-light)]"
                >
                  {collection.title}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 lg:min-w-[210px] lg:justify-end">
              <button
                type="button"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/82 md:w-auto md:gap-2 md:px-4 md:text-[10px] md:uppercase md:tracking-[0.12em]"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
              >
                <span className="h-[18px] w-[18px] shrink-0">
                  <SearchIcon />
                </span>
                <span className="hidden md:inline">Search</span>
              </button>
              <Link
                href="/cart"
                className="inline-flex h-12 min-w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-3 text-white md:min-w-0 md:gap-2 md:px-4 md:text-[10px] md:uppercase md:tracking-[0.12em]"
                aria-label={`Cart with ${itemCount} items`}
              >
                <span className="h-[18px] w-[18px] shrink-0">
                  <CartIcon />
                </span>
                <span className="hidden md:inline">Cart</span>
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--color-gold)] px-1.5 py-0.5 text-[9px] font-semibold leading-none text-[var(--color-bg-app)]">
                  {itemCount}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <div className="fixed inset-0 z-[70] bg-[rgba(10,10,15,0.9)] backdrop-blur-lg md:hidden">
          <div className="ml-auto flex h-full w-full max-w-sm flex-col border-l border-white/8 bg-[linear-gradient(180deg,rgba(20,20,25,0.98),rgba(10,10,15,0.98))] p-6">
            <div className="flex items-center justify-between">
              <p className="font-heading text-4xl text-white">Browse</p>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation"
              >
                <span className="h-5 w-5">
                  <CloseIcon />
                </span>
              </button>
            </div>

            <div className="mt-8 grid gap-3">
              {collections.map((collection) => (
                <Link
                  key={collection.slug}
                  href={`/collections/${collection.slug}`}
                  className="rounded-[18px] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm uppercase tracking-[0.18em] text-white/78"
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
        <div className="fixed inset-0 z-[80] bg-[rgba(10,10,15,0.88)] px-4 py-6 backdrop-blur-xl sm:px-6">
          <div className="mx-auto max-w-4xl rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.98),rgba(10,10,15,0.98))] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="eyebrow-label">Search the catalog</p>
                <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] leading-[0.94] text-white">
                  Find a stone, ritual oil, herb, or candle fast.
                </h2>
              </div>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
              >
                <span className="h-5 w-5">
                  <CloseIcon />
                </span>
              </button>
            </div>

            <label className="mt-6 block">
              <span className="sr-only">Search products</span>
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search amethyst, candles, herbs, books..."
                className="shop-input"
              />
            </label>

            <div className="mt-6 grid gap-3">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <Link
                    key={item.handle}
                    href={`/products/${item.handle}`}
                    className="grid grid-cols-[72px,1fr,auto] items-center gap-4 rounded-[22px] border border-white/8 bg-white/[0.03] p-3 transition hover:border-[var(--color-amethyst-light)]/34 hover:bg-white/[0.06]"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <div className="relative h-[72px] w-[72px] overflow-hidden rounded-[18px] border border-white/10 bg-[linear-gradient(180deg,rgba(243,231,200,0.96),rgba(216,194,148,0.92))]">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="72px"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-[1.8rem] leading-none text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/46">
                        {item.collectionTitle}
                      </p>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-gold)]">
                      {item.priceLabel}
                    </p>
                  </Link>
                ))
              ) : (
                <div className="rounded-[24px] border border-dashed border-white/10 bg-white/[0.03] p-6 text-center">
                  <p className="eyebrow-label">
                    {query.trim().length > 0 ? "No matches" : "Ready to search"}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/62">
                    {query.trim().length > 0
                      ? "Try a collection name like bracelets, candles, or herbs."
                      : "Search by product name or collection."}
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
