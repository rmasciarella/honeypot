import { cache } from "react";

import {
  categoryNavigation,
  collectionDefinitions,
  getCollectionDefinition,
  type CollectionDefinition,
  type StorefrontProduct,
} from "@/lib/storefront/catalog";

const SHOP_BASE_URL = "https://honeypotlasvegas.myshopify.com";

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
  const response = await fetch(`${SHOP_BASE_URL}${path}`, {
    next: { revalidate: 3600 },
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  }

  return (await response.json()) as T;
}

const fetchProductsForCollection = cache(async (slug: string) => {
  const data = await fetchJson<{ products: ShopifyProduct[] }>(
    `/collections/${slug}/products.json?limit=250`,
  );
  return data.products.map((product) => normalizeProduct(product, slug));
});

export const getAllProducts = cache(async () => {
  const collectionProducts = await Promise.all(
    categoryNavigation.map(async (collection) => ({
      slug: collection.slug,
      products: await fetchProductsForCollection(collection.slug),
    })),
  );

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

  return fetchProductsForCollection(slug);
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
