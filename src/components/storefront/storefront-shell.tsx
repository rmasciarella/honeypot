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

  return (
    <div className="min-h-screen bg-[var(--color-bg-app)] text-[var(--color-text-primary)]">
      {/* ── Announcement Strip ── */}
      <div className="announcement-strip">
        <span className="announcement-dot" />
        {announcement}
      </div>

      <HeaderClient collections={navigation} searchItems={searchItems} />

      {children}

      {/* ── Footer ── */}
      <footer className="site-footer">
        {/* Top: Brand + Decorative Rule */}
        <div className="site-container">
          <div className="footer-top">
            <div className="footer-brand">
              <p className="footer-brand-name">Honeypot</p>
              <p className="footer-brand-sub">Las Vegas</p>
            </div>
            <div className="footer-tagline">
              <p>Hand-selected crystals, ritual pieces, and&nbsp;jewelry</p>
              <p>from the Arts District storefront.</p>
            </div>
          </div>

          <div className="footer-rule">
            <span className="footer-rule-diamond" />
          </div>

          {/* Middle: Info Columns */}
          <div className="footer-columns">
            <div className="footer-col">
              <h3 className="footer-col-heading">Browse</h3>
              <div className="footer-browse-grid">
                {navigation.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/collections/${c.slug}`}
                    className="footer-link"
                  >
                    {c.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-heading">Visit</h3>
              <div className="footer-info-lines">
                {storeInfo.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link footer-instagram"
                >
                  {storeInfo.instagramHandle}
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-heading">Hours</h3>
              <div className="footer-info-lines">
                {storeInfo.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <p className="footer-copyright">
              {currentYear} Honeypot Las Vegas
            </p>
            <div className="footer-payments">
              <span>Visa</span>
              <span className="footer-dot">·</span>
              <span>Mastercard</span>
              <span className="footer-dot">·</span>
              <span>Apple Pay</span>
              <span className="footer-dot">·</span>
              <span>Shop Pay</span>
            </div>
            <p className="footer-stripe">Secure checkout via Stripe</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
