import Link from "next/link";

import type { CollectionDefinition, StorefrontProduct } from "@/lib/storefront";
import { storeInfo } from "@/lib/storefront";

import { ProductCard } from "./product-card";
import styles from "./home-page.module.css";

function CollectionFeatureCard({
  slug,
  title,
  eyebrow,
  spotlight,
  count,
}: CollectionDefinition & { count: number }) {
  return (
    <Link
      href={`/collections/${slug}`}
      className={styles.collectionCard}
    >
      <div className={styles.collectionCardContent}>
        <div className={styles.collectionCardLabel}>{eyebrow}</div>
        <h3 className={styles.collectionCardTitle}>{title}</h3>
        <p className={styles.collectionCardDesc}>{spotlight}</p>
        <div className={styles.collectionCardCount}>{count} ITEMS &rarr;</div>
      </div>
    </Link>
  );
}

export function HomePage({
  featuredProducts,
  collectionStats,
}: {
  featuredProducts: StorefrontProduct[];
  collectionStats: Array<CollectionDefinition & { count: number }>;
}) {
  const collectionGrid = collectionStats.filter((collection) =>
    ["bracelet", "selenite", "ritual-oils", "onyx", "herbs", "free-form"].includes(
      collection.slug,
    ),
  );

  return (
    <main>
      <header className={styles.hero}>
        <div className={`${styles.heroOrb} ${styles.heroOrbOne}`} />
        <div className={`${styles.heroOrb} ${styles.heroOrbTwo}`} />
        <div className={`${styles.heroOrb} ${styles.heroOrbThree}`} />

        <div className={styles.heroContent}>
          <div className="eyebrow-label">Las Vegas Crystal Boutique</div>
          <h1 className={styles.heroHeading}>
            Ritual objects, gemstones, oils, and gifts hand-selected for your
            journey.
          </h1>
          <p className={styles.heroSubtext}>
            All material in our physical and online shop is hand-selected. We pride
            ourselves in the love we have for our crystal babies and sacred tools.
          </p>

          <div className={styles.heroCtas}>
            <Link href="/collections/bracelet" className="shop-btn-primary px-7">
              Shop Bracelets
            </Link>
            <Link href="/collections/all" className="shop-btn-secondary px-7">
              Browse Everything
            </Link>
          </div>

          <div className={styles.heroInfoStrip}>
            <article className={styles.heroInfoCard}>
              <div className={styles.heroInfoCardLabel}>Live Catalog</div>
              <div className={styles.heroInfoCardText}>
                {collectionStats.reduce((sum, collection) => sum + collection.count, 0)}{" "}
                indexed collection entries from the current inventory
              </div>
            </article>
            <article className={styles.heroInfoCard}>
              <div className={styles.heroInfoCardLabel}>Best Entry</div>
              <div className={styles.heroInfoCardText}>
                Bracelets, oils, and herbs lead the experience
              </div>
            </article>
            <article className={styles.heroInfoCard}>
              <div className={styles.heroInfoCardLabel}>Store-First</div>
              <div className={styles.heroInfoCardText}>
                {storeInfo.addressLines[0]} with local pickup and in-store energy
              </div>
            </article>
          </div>
        </div>
      </header>

      <section className={styles.atmosphere}>
        <div className={styles.atmosphereContainer}>
          <div>
            <div className={styles.sectionHeader}>
              <p className="eyebrow-label">Welcome</p>
              <h2 className={styles.sectionTitle}>Welcome to our online shop!</h2>
              <p className={styles.sectionText}>
                Step into the energetic sanctuary of Honeypot Las Vegas. Our collection of
                hand-selected crystals, gemstones, ritual oils, and sacred tools has been
                carefully curated to support your spiritual journey.
              </p>
            </div>
          </div>

          <div className={styles.atmosphereCards}>
            <article className={styles.infoCard}>
              <div className={styles.infoCardLabel}>Physical Store</div>
              <div className={styles.infoCardText}>
                {storeInfo.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </article>
            <article className={styles.infoCard}>
              <div className={styles.infoCardLabel}>Store Hours</div>
              <div className={styles.infoCardText}>
                {storeInfo.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="mt-4">Follow us: {storeInfo.instagramHandle}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.featuredSection}>
        <div className={styles.featuredContainer}>
          <div className={styles.sectionHeader}>
            <p className="eyebrow-label">Featured Products</p>
            <h2 className={styles.sectionTitle}>The best of the Honeypot.</h2>
          </div>

          <div className={styles.productsGrid}>
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.collectionsSection}>
        <div className={styles.collectionsContainer}>
          <div className={styles.sectionHeaderCentered}>
            <p className="eyebrow-label">Collections</p>
            <h2 className={styles.sectionTitle}>Explore by category.</h2>
          </div>

          <div className={styles.collectionsGrid}>
            {collectionGrid.map((collection) => (
              <CollectionFeatureCard
                key={collection.slug}
                {...collection}
                count={collection.count}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.newsletterSection}>
        <div className={styles.newsletterContainer}>
          <div className={styles.newsletterInner}>
            <p className="eyebrow-label">Stay in the circle</p>
            <h2 className={styles.newsletterHeading}>Keep up with new arrivals and storefront drops.</h2>
            <p className={styles.newsletterText}>
              Sign up for our newsletter to get the latest on new products, restocks, and exclusive offers.
            </p>
            <div className={styles.newsletterForm}>
              <input
                className={styles.newsletterInput}
                type="email"
                placeholder="Enter your email address"
                readOnly
              />
              <Link href="/collections/all" className={styles.newsletterButton}>
                Browse All
              </Link>
            </div>
            <p className={styles.newsletterSocial}>
              Follow us on Instagram:{" "}
              <a
                href={`https://www.instagram.com/${storeInfo.instagramHandle.replace(/^@/, "")}/`}
                target="_blank"
                rel="noreferrer"
              >
                {storeInfo.instagramHandle}
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
