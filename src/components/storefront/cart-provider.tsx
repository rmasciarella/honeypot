"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "honeypot-cart";
const EMPTY_CART: CartLine[] = [];

let cachedRaw: string | null = null;
let cachedItems: CartLine[] = EMPTY_CART;

export interface CartProduct {
  handle: string;
  title: string;
  priceCents: number;
  priceLabel: string;
  imageUrl: string | null;
  collectionSlug: string;
}

export interface CartLine extends CartProduct {
  quantity: number;
}

interface CartContextValue {
  items: CartLine[];
  itemCount: number;
  subtotalCents: number;
  addItem: (product: CartProduct, quantity?: number) => void;
  removeItem: (handle: string) => void;
  updateQuantity: (handle: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart() {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    cachedRaw = null;
    cachedItems = EMPTY_CART;
    return EMPTY_CART;
  }

  if (raw === cachedRaw) {
    return cachedItems;
  }

  try {
    cachedRaw = raw;
    cachedItems = JSON.parse(raw) as CartLine[];
    return cachedItems;
  } catch {
    cachedRaw = null;
    cachedItems = EMPTY_CART;
    return EMPTY_CART;
  }
}

function getServerCartSnapshot() {
  return EMPTY_CART;
}

function writeStoredCart(items: CartLine[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("honeypot-cart-updated"));
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleChange = () => {
    callback();
  };

  window.addEventListener("storage", handleChange);
  window.addEventListener("honeypot-cart-updated", handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener("honeypot-cart-updated", handleChange);
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribe,
    readStoredCart,
    getServerCartSnapshot,
  );

  const value = useMemo<CartContextValue>(() => {
    return {
      items,
      itemCount: items.reduce((count, item) => count + item.quantity, 0),
      subtotalCents: items.reduce(
        (subtotal, item) => subtotal + item.priceCents * item.quantity,
        0,
      ),
      addItem: (product, quantity = 1) => {
        const existingItem = items.find((item) => item.handle === product.handle);

        if (!existingItem) {
          writeStoredCart([...items, { ...product, quantity }]);
          return;
        }

        writeStoredCart(
          items.map((item) =>
            item.handle === product.handle
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          ),
        );
      },
      removeItem: (handle) => {
        writeStoredCart(
          items.filter((item) => item.handle !== handle),
        );
      },
      updateQuantity: (handle, quantity) => {
        writeStoredCart(
          items
            .map((item) =>
              item.handle === handle ? { ...item, quantity } : item,
            )
            .filter((item) => item.quantity > 0),
        );
      },
      clearCart: () => {
        writeStoredCart([]);
      },
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
