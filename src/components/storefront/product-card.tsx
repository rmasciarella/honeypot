import Image from "next/image";
import Link from "next/link";

import { getCollectionTitle, type StorefrontProduct } from "@/lib/storefront";

import { AddToCartButton } from "./add-to-cart-button";
import styles from "./product-card.module.css";

export function ProductCard({
  product,
  showCollection = false,
}: {
  product: StorefrontProduct;
  showCollection?: boolean;
}) {
  const fallbackLabel = product.title.split(" ").slice(0, 3).join(" ");

  return (
    <article className={styles.productCard}>
      <Link href={`/products/${product.handle}`} className={styles.imageLink}>
        <div className={styles.productImage}>
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.title}
              fill
              className={styles.productImageInner}
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 25vw"
            />
          ) : (
            <span className={styles.fallbackLabel}>{fallbackLabel}</span>
          )}
          <span className={styles.productPrice}>{product.priceLabel}</span>
        </div>
      </Link>

      <div className={styles.productContent}>
        {showCollection ? (
          <p className={styles.collectionLabel}>
            {getCollectionTitle(product.primaryCollectionSlug)}
          </p>
        ) : null}

        <Link href={`/products/${product.handle}`}>
          <h3 className={styles.productName}>{product.title}</h3>
        </Link>

        <p className={styles.productDescription}>{product.excerpt}</p>

        <div className={styles.productActions}>
          <Link href={`/products/${product.handle}`} className={styles.productActionView}>
            View
          </Link>
          <AddToCartButton
            fullWidth
            compact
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
    </article>
  );
}
