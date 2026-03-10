"use client";

import { useEffect } from "react";

import { useCart } from "./cart-provider";

export function ClearCartOnMount() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
