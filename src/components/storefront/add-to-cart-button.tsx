"use client";

import { useEffect, useState } from "react";

import { useCart, type CartProduct } from "./cart-provider";

export function AddToCartButton({
  product,
  fullWidth = false,
  compact = false,
}: {
  product: CartProduct;
  fullWidth?: boolean;
  compact?: boolean;
}) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setJustAdded(false);
    }, 1400);

    return () => window.clearTimeout(timeout);
  }, [justAdded]);

  return (
    <button
      type="button"
      onClick={() => {
        addItem(product);
        setJustAdded(true);
      }}
      className={`inline-flex min-h-11 items-center justify-center rounded-full border font-semibold uppercase transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${
        fullWidth ? "w-full" : ""
      } ${
        compact
          ? "px-3 py-2 text-[11px] tracking-[0.18em]"
          : "px-5 py-3 text-[11px] tracking-[0.18em]"
      } ${
        justAdded
          ? "border-emerald-400/50 bg-emerald-400/15 text-white"
          : "border-transparent bg-[var(--color-gold)] text-[var(--color-bg-app)] hover:-translate-y-0.5 hover:bg-[var(--color-gold-hover)]"
      }`}
      aria-live="polite"
    >
      {justAdded ? "Added" : "Add to Cart"}
    </button>
  );
}
