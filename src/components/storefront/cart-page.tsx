"use client";

import Image from "next/image";
import Link from "next/link";

import { getCollectionTitle, type StorefrontProduct } from "@/lib/storefront";

import { CheckoutButton } from "./checkout-button";
import { ProductCard } from "./product-card";
import { useCart } from "./cart-provider";
import styles from "./cart-page.module.css";

function formatMoney(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

/* ── Inline SVG icons ── */

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

function BagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   EMPTY STATE
   ═══════════════════════════════════════════════════════════ */

function CartEmpty({
  recommendedProducts,
}: {
  recommendedProducts: StorefrontProduct[];
}) {
  return (
    <main className={styles.emptyRoot}>
      <section className={styles.emptyHero}>
        <BagIcon className={styles.emptyIcon} />
        <h1 className={styles.emptyTitle}>Your collection awaits</h1>
        <p className={styles.emptySubtext}>
          Nothing here yet. Browse our hand-selected crystals, ritual oils, and
          sacred pieces to begin.
        </p>
        <div className={styles.emptyCtas}>
          <Link href="/collections/all" className={styles.emptyPrimaryBtn}>
            Shop All
          </Link>
          <Link href="/collections/bracelet" className={styles.emptySecondaryBtn}>
            Bracelets
          </Link>
          <Link href="/collections/ritual-oils" className={styles.emptySecondaryBtn}>
            Ritual Oils
          </Link>
        </div>
      </section>

      {recommendedProducts.length > 0 && (
        <section className={styles.recsSection}>
          <div className={styles.recsHeader}>
            <h2 className={styles.recsTitle}>Start here</h2>
            <Link href="/collections/all" className={styles.recsLink}>
              View all &rarr;
            </Link>
          </div>
          <div className={styles.recsGrid}>
            {recommendedProducts.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

/* ═══════════════════════════════════════════════════════════
   CART ITEM
   ═══════════════════════════════════════════════════════════ */

function CartItem({
  item,
  index,
  onUpdateQuantity,
  onRemove,
}: {
  item: {
    handle: string;
    title: string;
    priceCents: number;
    priceLabel: string;
    imageUrl: string | null;
    collectionSlug: string;
    quantity: number;
  };
  index: number;
  onUpdateQuantity: (handle: string, qty: number) => void;
  onRemove: (handle: string) => void;
}) {
  const lineTotal = item.quantity * item.priceCents;

  return (
    <article
      className={styles.cartItem}
      style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
    >
      {/* Image */}
      <Link href={`/products/${item.handle}`} className={styles.itemImageWrap}>
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            className={styles.itemImage}
            sizes="140px"
          />
        ) : null}
      </Link>

      {/* Details */}
      <div className={styles.itemDetails}>
        <div className={styles.itemTop}>
          <div className={styles.itemInfo}>
            <p className={styles.itemCollection}>
              {getCollectionTitle(item.collectionSlug)}
            </p>
            <Link href={`/products/${item.handle}`}>
              <h2 className={styles.itemTitle}>{item.title}</h2>
            </Link>
            <p className={styles.itemUnitPrice}>{item.priceLabel} each</p>
          </div>
          <button
            type="button"
            className={styles.removeBtn}
            onClick={() => onRemove(item.handle)}
            aria-label={`Remove ${item.title} from cart`}
          >
            <XIcon className={styles.removeBtnIcon} />
          </button>
        </div>

        <div className={styles.itemBottom}>
          <div className={styles.qtyControl}>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => onUpdateQuantity(item.handle, item.quantity - 1)}
              aria-label={`Decrease quantity of ${item.title}`}
            >
              −
            </button>
            <span className={styles.qtyValue}>{item.quantity}</span>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => onUpdateQuantity(item.handle, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.title}`}
            >
              +
            </button>
          </div>
          <span className={styles.lineTotal}>{formatMoney(lineTotal)}</span>
        </div>
      </div>
    </article>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN CART PAGE
   ═══════════════════════════════════════════════════════════ */

export function CartPage({
  recommendedProducts,
}: {
  recommendedProducts: StorefrontProduct[];
}) {
  const { items, subtotalCents, updateQuantity, removeItem, clearCart } =
    useCart();

  if (items.length === 0) {
    return <CartEmpty recommendedProducts={recommendedProducts} />;
  }

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <main className={styles.cartRoot}>
      {/* Header */}
      <div className={styles.cartHeader}>
        <nav className={styles.cartBreadcrumb}>
          <Link href="/">Home</Link>
          <span className={styles.cartBreadcrumbSep}>&#x2f;</span>
          <span>Cart</span>
        </nav>
        <h1 className={styles.cartTitle}>
          Your cart
          <span className={styles.cartCount}>
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        </h1>
      </div>

      {/* Two-column layout */}
      <div className={styles.cartGrid}>
        {/* Items */}
        <section className={styles.itemList}>
          {items.map((item, i) => (
            <CartItem
              key={item.handle}
              item={item}
              index={i}
              onUpdateQuantity={updateQuantity}
              onRemove={removeItem}
            />
          ))}
        </section>

        {/* Summary */}
        <aside className={styles.summaryPanel}>
          <p className={styles.summaryLabel}>Order Summary</p>
          <h2 className={styles.summaryTitle}>Checkout</h2>

          <div className={styles.summaryLines}>
            <div className={styles.summaryRow}>
              <span className={styles.summaryRowLabel}>
                Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
              </span>
              <span className={styles.summaryRowValue}>
                {formatMoney(subtotalCents)}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.summaryRowLabel}>Shipping</span>
              <span className={styles.summaryRowValue}>Calculated at checkout</span>
            </div>

            <div className={styles.summaryDivider} />

            <div className={styles.summaryTotal}>
              <span className={styles.summaryTotalLabel}>Total</span>
              <span className={styles.summaryTotalValue}>
                {formatMoney(subtotalCents)}
              </span>
            </div>
          </div>

          <div className={styles.checkoutArea}>
            <CheckoutButton />
            <button
              type="button"
              className={styles.clearBtn}
              onClick={clearCart}
            >
              Clear cart
            </button>
          </div>

          <p className={styles.summaryNote}>
            <ShieldIcon className={styles.summaryNoteIcon} />
            Secure checkout powered by Stripe
          </p>
        </aside>
      </div>
    </main>
  );
}
