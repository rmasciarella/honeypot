import Link from "next/link";

import {
  getCategoryNavigation,
  type CollectionDefinition,
  type StorefrontProduct,
} from "@/lib/storefront";

import { ProductCard } from "./product-card";
import styles from "./collection-page.module.css";

export function CollectionPage({
  collection,
  products,
}: {
  collection: CollectionDefinition;
  products: StorefrontProduct[];
}) {
  const firstPicks = products.slice(0, 3);
  const relatedCollections = getCategoryNavigation()
    .filter((entry) => entry.slug !== collection.slug)
    .slice(0, 6);

  return (
    <main>
      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link>
        <span> / </span>
        <span>{collection.title}</span>
      </div>

      <section className={styles.collectionHeader}>
        <div className={styles.collectionHeaderContent}>
          <p className="eyebrow-label">{collection.eyebrow}</p>
          <h1 className={styles.collectionHeaderTitle}>{collection.title}</h1>
          <p className={styles.collectionHeaderDescription}>{collection.blurb}</p>
          <div className={styles.collectionHeaderStats}>
            {products.length} Active Products · Live Store Inventory
          </div>

          <div className={styles.collectionHeaderNote}>
            <div className={styles.collectionHeaderNoteLabel}>Collection Note</div>
            <div className={styles.collectionHeaderNoteText}>{collection.spotlight}</div>
          </div>
        </div>
        <div className={styles.collectionHeaderDecor} />
      </section>

      {firstPicks.length > 0 ? (
        <section className={styles.firstPicks}>
          <p className="eyebrow-label">First Picks</p>
          <div className={styles.firstPicksList}>
            {firstPicks.map((product, index) => (
              <Link
                key={product.handle}
                href={`/products/${product.handle}`}
                className={styles.firstPicksItem}
              >
                <span className={styles.firstPicksItemNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.firstPicksItemName}>{product.title}</span>
                <span className={styles.firstPicksItemPrice}>{product.priceLabel}</span>
                <span className={styles.firstPicksItemArrow}>→</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className={styles.browseCollection}>
        <div className={styles.browseCollectionHeader}>
          <div>
            <p className="eyebrow-label">Browse Collection</p>
            <h2 className={styles.browseCollectionTitle}>
              Every available piece in {collection.title.toLowerCase()}.
            </h2>
          </div>
          <p className={styles.browseCollectionText}>
            The previous layout made every card compete at once. This grid reduces
            noise, keeps prices legible, and gives the image stage more space so
            each piece can breathe.
          </p>
        </div>

        <div className={styles.productGrid}>
          {products.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>

      <section className={styles.relatedCollections}>
        <p className="eyebrow-label">More Collections</p>
        <div className={styles.relatedCollectionsList}>
          {relatedCollections.map((entry) => (
            <Link
              key={entry.slug}
              href={`/collections/${entry.slug}`}
              className="shop-chip"
            >
              {entry.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
