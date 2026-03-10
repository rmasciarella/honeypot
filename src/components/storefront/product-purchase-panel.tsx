"use client";

import { useState } from "react";

import { useCart, type CartProduct } from "./cart-provider";

export function ProductPurchasePanel({
  product,
}: {
  product: CartProduct;
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const quantityLabel = `${quantity}`.padStart(2, "0");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] font-semibold">
          Quantity
        </p>
        <div className="mt-3 inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-raised)] text-lg text-white/82 transition hover:border-[var(--color-amethyst-light)]"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="inline-flex h-[44px] w-[60px] items-center justify-center rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-raised)] text-sm font-semibold uppercase tracking-[0.18em] text-white">
            {quantityLabel}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((current) => current + 1)}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-raised)] text-lg text-white/82 transition hover:border-[var(--color-amethyst-light)]"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          addItem(product, quantity);
          setJustAdded(true);
          window.setTimeout(() => setJustAdded(false), 1500);
        }}
        className={`inline-flex h-[56px] w-full items-center justify-center rounded-xl px-5 text-[14px] font-bold uppercase tracking-[0.15em] transition ${
          justAdded
            ? "border border-emerald-400/40 bg-emerald-400/12 text-white"
            : "bg-[var(--color-gold)] text-[var(--color-bg-app)] shadow-[0_4px_20px_rgba(212,168,83,0.2)] hover:bg-[var(--color-gold-hover)]"
        }`}
      >
        {justAdded ? `Added ${quantity} to cart` : "Add to Cart"}
      </button>
    </div>
  );
}
