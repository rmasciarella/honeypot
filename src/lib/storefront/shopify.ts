import { cache } from "react";

import {
  categoryNavigation,
  collectionDefinitions,
  getCollectionDefinition,
  type CollectionDefinition,
  type StorefrontProduct,
} from "@/lib/storefront/catalog";
import catalogSnapshot from "@/lib/storefront/catalog-snapshot.json";

const SHOP_BASE_URL = "https://honeypotlasvegas.myshopify.com";
const SHOPIFY_TIMEOUT_MS = 12000;
const SHOPIFY_RETRY_COUNT = 2;

interface ShopifyProduct {
  handle: string;
  title: string;
  body_html?: string;
  vendor: string;
  product_type: string;
  tags: string[];
  images: Array<{ src: string }>;
  variants: Array<{ price: string }>;
}

function formatPrice(priceCents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: priceCents % 100 === 0 ? 0 : 2,
  }).format(priceCents / 100);
}

function toAbsoluteImage(url: string | undefined) {
  if (!url) {
    return null;
  }

  if (url.startsWith("//")) {
    return `https:${url}`;
  }

  return url;
}

function stripHtml(html: string) {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function createExcerpt(description: string, collectionTitle: string) {
  if (description.length === 0) {
    return `${collectionTitle} selected for the Honeypot Las Vegas storefront.`;
  }

  if (description.length <= 148) {
    return description;
  }

  return `${description.slice(0, 145).trimEnd()}...`;
}

function normalizeProduct(
  rawProduct: ShopifyProduct,
  collectionSlug: string,
): StorefrontProduct {
  const priceCents = Number.parseInt(
    rawProduct.variants[0]?.price?.replace(".", "") ?? "0",
    10,
  );
  const description = stripHtml(rawProduct.body_html ?? "");
  const collectionTitle =
    getCollectionDefinition(collectionSlug)?.title ?? "Collection";

  return {
    handle: rawProduct.handle,
    title: rawProduct.title,
    description,
    excerpt: createExcerpt(description, collectionTitle),
    priceCents,
    priceLabel: formatPrice(priceCents),
    imageUrl: toAbsoluteImage(rawProduct.images[0]?.src),
    imageUrls: rawProduct.images
      .map((image) => toAbsoluteImage(image.src))
      .filter((url): url is string => Boolean(url)),
    productType: rawProduct.product_type || collectionTitle,
    vendor: rawProduct.vendor,
    collectionSlugs: [collectionSlug],
    primaryCollectionSlug: collectionSlug,
  };
}

async function fetchJson<T>(path: string): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= SHOPIFY_RETRY_COUNT; attempt += 1) {
    try {
      const response = await fetch(`${SHOP_BASE_URL}${path}`, {
        next: { revalidate: 3600 },
        headers: {
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(SHOPIFY_TIMEOUT_MS),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch ${path}: ${response.status}`);
      }

      return (await response.json()) as T;
    } catch (error) {
      lastError = error;

      if (attempt < SHOPIFY_RETRY_COUNT) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 400));
      }
    }
  }

  throw lastError;
}

function cloneProducts(products: StorefrontProduct[]) {
  return products.map((product) => ({
    ...product,
    imageUrls: [...product.imageUrls],
    collectionSlugs: [...product.collectionSlugs],
  }));
}

function getSnapshotProducts() {
  return cloneProducts(catalogSnapshot as StorefrontProduct[]);
}

function getSnapshotCollectionProducts(slug: string) {
  const products = getSnapshotProducts();

  if (slug === "all") {
    return products;
  }

  return products.filter((product) => product.collectionSlugs.includes(slug));
}

const fetchProductsForCollection = cache(async (slug: string) => {
  const data = await fetchJson<{ products: ShopifyProduct[] }>(
    `/collections/${slug}/products.json?limit=250`,
  );
  return data.products.map((product) => normalizeProduct(product, slug));
});

export const getAllProducts = cache(async () => {
  let collectionProducts: Array<{ slug: string; products: StorefrontProduct[] }>;

  try {
    collectionProducts = await Promise.all(
      categoryNavigation.map(async (collection) => ({
        slug: collection.slug,
        products: await fetchProductsForCollection(collection.slug),
      })),
    );
  } catch (error) {
    console.warn("storefront.catalog.fallback_snapshot", error);
    return getSnapshotProducts();
  }

  const productMap = new Map<string, StorefrontProduct>();

  for (const group of collectionProducts) {
    for (const product of group.products) {
      const existing = productMap.get(product.handle);
      if (!existing) {
        productMap.set(product.handle, product);
        continue;
      }

      existing.collectionSlugs = Array.from(
        new Set([...existing.collectionSlugs, group.slug]),
      );
    }
  }

  return Array.from(productMap.values()).sort((left, right) =>
    left.title.localeCompare(right.title),
  );
});

export const getCollectionProducts = cache(async (slug: string) => {
  if (slug === "all") {
    return getAllProducts();
  }

  try {
    return await fetchProductsForCollection(slug);
  } catch (error) {
    console.warn("storefront.collection.fallback_snapshot", { slug, error });
    return getSnapshotCollectionProducts(slug);
  }
});

export async function getCollectionPageData(slug: string) {
  const definition = getCollectionDefinition(slug);

  if (!definition) {
    return null;
  }

  return {
    definition,
    products: await getCollectionProducts(slug),
  };
}

export async function getProductByHandle(handle: string) {
  const products = await getAllProducts();
  return products.find((product) => product.handle === handle) ?? null;
}

export async function getRelatedProducts(product: StorefrontProduct, limit = 4) {
  const collectionProducts = await getCollectionProducts(product.primaryCollectionSlug);
  return collectionProducts
    .filter((candidate) => candidate.handle !== product.handle)
    .slice(0, limit);
}

export async function getFeaturedProducts(handles: readonly string[]) {
  const products = await getAllProducts();
  const productMap = new Map(products.map((product) => [product.handle, product]));
  return handles
    .map((handle) => productMap.get(handle))
    .filter((product): product is StorefrontProduct => Boolean(product));
}

export function getSearchIndex(products: StorefrontProduct[]) {
  return products.map((product) => ({
    handle: product.handle,
    title: product.title,
    priceLabel: product.priceLabel,
    imageUrl: product.imageUrl,
    collectionTitle:
      getCollectionDefinition(product.primaryCollectionSlug)?.title ??
      product.primaryCollectionSlug,
  }));
}

export function getCollectionStats(products: StorefrontProduct[]) {
  return categoryNavigation.map((collection) => ({
    ...collection,
    count: products.filter((product) => product.collectionSlugs.includes(collection.slug))
      .length,
  }));
}

export function getPrimaryCollectionDefinition(product: StorefrontProduct) {
  return getCollectionDefinition(product.primaryCollectionSlug);
}

export function getCollectionTitle(slug: string) {
  return getCollectionDefinition(slug)?.title ?? slug;
}

export function getCategoryNavigation() {
  return categoryNavigation;
}

export function getAllCollectionDefinitions() {
  return collectionDefinitions;
}

export type CollectionWithProducts = {
  definition: CollectionDefinition;
  products: StorefrontProduct[];
};
