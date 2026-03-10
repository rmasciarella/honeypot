import Image from "next/image";
import Link from "next/link";

import { getCollectionTitle, type StorefrontProduct } from "@/lib/storefront";

import { AddToCartButton } from "./add-to-cart-button";

function ProductVisual({ product }: { product: StorefrontProduct }) {
  const fallbackLabel = product.title.split(" ").slice(0, 3).join(" ");

  return (
    <div className="relative aspect-[4/4.2] overflow-hidden rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(246,234,205,0.98),rgba(221,200,158,0.92))]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.32),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.12),transparent_24%)]" />
      {product.imageUrl ? (
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 25vw"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.25),transparent_28%),radial-gradient(circle_at_50%_75%,rgba(124,58,237,0.18),transparent_24%),rgba(184,154,102,0.25)] p-4">
          <span className="text-[10px] uppercase tracking-[0.28em] text-black/45">
            {product.productType || "Honeypot Las Vegas"}
          </span>
          <span className="max-w-[8ch] font-heading text-3xl leading-[0.94] text-[#201710]">
            {fallbackLabel}
          </span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent,rgba(12,10,14,0.22))]" />
    </div>
  );
}

export function ProductCard({
  product,
  showCollection = false,
}: {
  product: StorefrontProduct;
  showCollection?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(18,16,22,0.95),rgba(11,10,15,0.99))] p-4 shadow-[0_18px_70px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]/24">
      <Link href={`/products/${product.handle}`} className="block">
        <ProductVisual product={product} />
      </Link>
      <div className="mt-4 flex flex-1 flex-col gap-3">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              {showCollection ? (
                <p className="truncate text-[10px] uppercase tracking-[0.24em] text-white/42">
                  {getCollectionTitle(product.primaryCollectionSlug)}
                </p>
              ) : null}
              <Link href={`/products/${product.handle}`} className="block">
                <h3 className="clamp-2 font-heading text-[clamp(1.45rem,1.6vw,1.8rem)] leading-[1] text-white">
                  {product.title}
                </h3>
              </Link>
            </div>
            <p className="shrink-0 rounded-full border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
              {product.priceLabel}
            </p>
          </div>
        </div>
        <p className="clamp-3 min-h-[4.25rem] text-[13px] leading-6 text-white/62">
          {product.excerpt}
        </p>
        <div className="mt-auto grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.handle}`}
            className="action-pill border border-white/10 bg-white/5 px-3 text-white transition hover:border-[var(--color-amethyst)]/35 hover:bg-white/10"
          >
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
