"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { CollectionDefinition } from "@/lib/storefront/catalog";

import { useCart } from "./cart-provider";

interface SearchItem {
  handle: string;
  title: string;
  priceLabel: string;
  imageUrl: string | null;
  collectionTitle: string;
}

/* ─── Icons ─── */

function HexIcon() {
  return (
    <svg viewBox="0 0 28 32" fill="none">
      <path
        d="M14 1L26.5 8.5V23.5L14 31L1.5 23.5V8.5L14 1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M14 8L21 12V20L14 24L7 20V12L14 8Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
        fill="none"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="8.5" cy="8.5" r="6" />
      <path d="M13 13l4.5 4.5" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 1L3 5v12a1 1 0 001 1h12a1 1 0 001-1V5l-2-4H5z" />
      <path d="M3 5h14" />
      <path d="M13 8a3 3 0 01-6 0" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M15 5L5 15" strokeLinecap="round" />
      <path d="M5 5l10 10" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Header ─── */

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
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll when overlays are open */
  useEffect(() => {
    if (isMenuOpen || isSearchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isSearchOpen]);

  /* Focus search input when overlay opens */
  useEffect(() => {
    if (isSearchOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [isSearchOpen]);

  /* Close on Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setQuery("");
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length === 0) return searchItems.slice(0, 6);
    return searchItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.collectionTitle.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, searchItems]);

  return (
    <>
      {/* ── Main Header Bar ── */}
      <header
        className="header-bar"
        data-scrolled={isScrolled ? "" : undefined}
      >
        <div className="site-container">
          <div className="header-inner">
            {/* Left: Mobile menu + Logo */}
            <div className="header-left">
              <button
                type="button"
                className="header-icon-btn menu-toggle"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open navigation"
              >
                <span className="menu-bars">
                  <span />
                  <span />
                </span>
              </button>

              <Link href="/" className="header-logo">
                <span className="header-logo-hex">
                  <HexIcon />
                </span>
                <span className="header-logo-text">
                  <span className="header-logo-name">Honeypot</span>
                  <span className="header-logo-sub">Las Vegas</span>
                </span>
              </Link>
            </div>

            {/* Center: Desktop nav */}
            <nav className="header-nav">
              {collections.slice(0, 6).map((c) => (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  className="header-nav-link"
                >
                  {c.title}
                </Link>
              ))}
            </nav>

            {/* Right: Search + Cart */}
            <div className="header-actions">
              <button
                type="button"
                className="header-icon-btn"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search products"
              >
                <span className="header-icon">
                  <SearchIcon />
                </span>
              </button>

              <Link href="/cart" className="header-cart-btn" aria-label={`Cart with ${itemCount} items`}>
                <span className="header-icon">
                  <CartIcon />
                </span>
                {itemCount > 0 && (
                  <span className="header-cart-count">{itemCount}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Navigation Drawer ── */}
      {isMenuOpen && (
        <div
          className="nav-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMenuOpen(false);
          }}
        >
          <div className="nav-drawer">
            <div className="nav-drawer-head">
              <div className="nav-drawer-brand">
                <span className="nav-drawer-hex">
                  <HexIcon />
                </span>
                <span className="nav-drawer-title">Honeypot</span>
              </div>
              <button
                type="button"
                className="header-icon-btn"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation"
              >
                <span className="header-icon">
                  <CloseIcon />
                </span>
              </button>
            </div>

            <nav className="nav-drawer-links">
              {collections.map((c, i) => (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  className="nav-drawer-link"
                  style={{ animationDelay: `${60 + i * 40}ms` }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="nav-drawer-link-title">{c.title}</span>
                  <span className="nav-drawer-link-arrow">
                    <ArrowRightIcon />
                  </span>
                </Link>
              ))}
            </nav>

            <div className="nav-drawer-footer">
              <Link
                href="/cart"
                className="nav-drawer-cart"
                onClick={() => setIsMenuOpen(false)}
              >
                View Cart
                {itemCount > 0 && (
                  <span className="header-cart-count">{itemCount}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── Search Overlay ── */}
      {isSearchOpen && (
        <div
          className="search-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSearch();
          }}
        >
          <div className="search-panel">
            <div className="search-panel-head">
              <div className="search-input-wrap">
                <span className="search-input-icon">
                  <SearchIcon />
                </span>
                <input
                  ref={searchInputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search crystals, oils, herbs..."
                  className="search-input"
                  type="search"
                />
              </div>
              <button
                type="button"
                className="search-close-btn"
                onClick={closeSearch}
              >
                Esc
              </button>
            </div>

            <div className="search-results">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, i) => (
                  <Link
                    key={item.handle}
                    href={`/products/${item.handle}`}
                    className="search-result-item"
                    style={{ animationDelay: `${i * 30}ms` }}
                    onClick={closeSearch}
                  >
                    <div className="search-result-img">
                      {item.imageUrl && (
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      )}
                    </div>
                    <div className="search-result-info">
                      <p className="search-result-name">{item.title}</p>
                      <p className="search-result-collection">
                        {item.collectionTitle}
                      </p>
                    </div>
                    <p className="search-result-price">{item.priceLabel}</p>
                  </Link>
                ))
              ) : (
                <div className="search-empty">
                  <p className="search-empty-label">
                    {query.trim() ? "No results found" : "Start typing to search"}
                  </p>
                  <p className="search-empty-hint">
                    {query.trim()
                      ? "Try a different term like bracelets, candles, or selenite."
                      : "Search by product name or collection."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
