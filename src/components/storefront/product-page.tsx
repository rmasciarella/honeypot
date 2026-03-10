import Image from "next/image";
import Link from "next/link";

import {
  getPrimaryCollectionDefinition,
  type StorefrontProduct,
} from "@/lib/storefront";

import { ProductGallery } from "./product-gallery";
import { ProductPurchasePanel } from "./product-purchase-panel";
import styles from "./product-page.module.css";

const collectionProperties: Record<string, string[]> = {
  bracelet: ["Daily ritual", "Wearable energy", "Giftable"],
  selenite: ["Clarity", "Purification", "Reset"],
  onyx: ["Grounding", "Protection", "Stability"],
  "ritual-oils": ["Intention", "Ritual work", "Atmosphere"],
  herbs: ["Botanical", "Ritual support", "Shelf staple"],
  candles: ["Atmosphere", "Focus", "Intention"],
  "free-form": ["Statement piece", "Display energy", "Collector shelf"],
};

export function ProductPage({
  product,
  relatedProducts,
}: {
  product: StorefrontProduct;
  relatedProducts: StorefrontProduct[];
}) {
  const collection = getPrimaryCollectionDefinition(product);
  const properties =
    (collection && collectionProperties[collection.slug]) ?? [
      "Hand-selected",
      "Storefront piece",
      "Ritual object",
    ];

  return (
    <main>
      <div className="site-container">
        <div className={styles.breadcrumb}>
          <Link href="/" className="transition hover:text-[var(--color-amethyst-light)]">
            Home
          </Link>
          <span>/</span>
          {collection ? (
            <>
              <Link
                href={`/collections/${collection.slug}`}
                className="transition hover:text-[var(--color-amethyst-light)]"
              >
                {collection.title}
              </Link>
              <span>/</span>
            </>
          ) : null}
          <span className="text-white/72">{product.title}</span>
        </div>

        <section className={styles.productHero}>
          <ProductGallery
            title={product.title}
            imageUrls={product.imageUrls}
            primaryImageUrl={product.imageUrl}
          />

          <div className={styles.productInfo}>
            <div>
              {collection ? <p className="eyebrow-label">{collection.eyebrow}</p> : null}
              <h1 className={styles.productName}>{product.title}</h1>
            </div>

            <div className={styles.priceAndBadge}>
              <span className={styles.productPrice}>{product.priceLabel}</span>
              <span className={styles.collectionBadge}>
                {collection?.title ?? product.productType ?? "Product"}
              </span>
            </div>

            <p className={styles.productDescription}>
              {product.description || product.excerpt}
            </p>

            <div className={styles.divider} />

            <div className={styles.infoGrid}>
              <article className={styles.infoItem}>
                <div className={styles.infoLabel}>Collection</div>
                <div className={styles.infoValue}>
                  {collection ? collection.title : "Featured product"}
                </div>
              </article>
              <article className={styles.infoItem}>
                <div className={styles.infoLabel}>Vendor</div>
                <div className={styles.infoValue}>{product.vendor}</div>
              </article>
            </div>

            <article className={styles.storeNote}>
              <div className={styles.infoLabel}>Store Note</div>
              <div className={styles.infoValue}>
                {collection?.spotlight ??
                  "A hand-selected piece from the Honeypot Las Vegas storefront."}
              </div>
            </article>

            <article className={styles.propertiesSection}>
              <div className={styles.infoLabel}>Crystal Properties</div>
              <div className={styles.propertiesTags}>
                {properties.map((property) => (
                  <span key={property} className={styles.propertyTag}>
                    {property}
                  </span>
                ))}
              </div>
            </article>

            <div className={styles.purchasePanel}>
              <ProductPurchasePanel
                product={{
                  handle: product.handle,
                  title: product.title,
                  priceCents: product.priceCents,
                  priceLabel: product.priceLabel,
                  imageUrl: product.imageUrl,
                  collectionSlug: product.primaryCollectionSlug,
                }}
              />
            </div>
          </div>
        </section>

        <section className={styles.productDetails}>
          <div className={styles.accordion}>
            <details className={styles.accordionItem} open>
              <summary className={styles.accordionSummary}>Description</summary>
              <div className={styles.accordionBody}>
                {product.description || product.excerpt}
              </div>
            </details>

            <details className={styles.accordionItem}>
              <summary className={styles.accordionSummary}>Shipping & Returns</summary>
              <div className={styles.accordionBody}>
                Orders ship within 2 to 3 business days from the Las Vegas storefront.
                Free shipping applies to orders over $75. Local pickup remains available,
                and returns are accepted within 14 days if the item is unused and in its
                original condition.
              </div>
            </details>

            <details className={styles.accordionItem}>
              <summary className={styles.accordionSummary}>Collection Context</summary>
              <div className={styles.accordionBody}>
                {collection?.blurb ??
                  "This piece is part of the live Honeypot Las Vegas storefront inventory."}
              </div>
            </details>
          </div>
        </section>

        {relatedProducts.length > 0 ? (
          <section className={styles.relatedSection}>
            <p className="eyebrow-label">Related Pieces</p>
            <h2 className={styles.relatedTitle}>More from this part of the shop.</h2>
            <p className={styles.relatedSubtitle}>
              Related inventory should feel like a continuation shelf.
            </p>

            <div className={styles.relatedGrid}>
              {relatedProducts.map((relatedProduct) => {
                const relatedCollection = getPrimaryCollectionDefinition(relatedProduct);
                return (
                  <Link
                    key={relatedProduct.handle}
                    href={`/products/${relatedProduct.handle}`}
                    className={styles.relatedCard}
                  >
                    <div className={styles.relatedCardImage}>
                      {relatedProduct.imageUrl ? (
                        <Image
                          src={relatedProduct.imageUrl}
                          alt={relatedProduct.title}
                          fill
                          className="object-contain p-4"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        />
                      ) : null}
                    </div>
                    <div className={styles.relatedCardInfo}>
                      <div className={styles.relatedCardName}>{relatedProduct.title}</div>
                      <div className={styles.relatedCardPrice}>{relatedProduct.priceLabel}</div>
                      <div className={styles.relatedCardMeta}>
                        {relatedCollection?.title ?? relatedProduct.productType ?? "Product"}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
