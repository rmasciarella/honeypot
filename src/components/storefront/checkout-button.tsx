"use client";

import { useState, useTransition } from "react";

import { useCart } from "./cart-provider";

export function CheckoutButton() {
  const { items } = useCart();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <div className="mt-8">
      <button
        type="button"
        disabled={items.length === 0 || isPending}
        onClick={() => {
          startTransition(async () => {
            setErrorMessage(null);

            try {
              const response = await fetch("/api/checkout/session", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  items: items.map((item) => ({
                    handle: item.handle,
                    quantity: item.quantity,
                  })),
                }),
              });

              const payload = (await response.json()) as {
                url?: string;
                error?: string;
              };

              if (!response.ok || !payload.url) {
                setErrorMessage(
                  payload.error ?? "Unable to start checkout right now.",
                );
                return;
              }

              window.location.assign(payload.url);
            } catch {
              setErrorMessage("Unable to start checkout right now.");
            }
          });
        }}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-gold)] px-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-bg-app)] disabled:cursor-not-allowed disabled:bg-[var(--color-gold)]/30 disabled:text-white/70"
      >
        {isPending ? "Redirecting to Stripe..." : "Secure Checkout"}
      </button>
      <p className="mt-3 text-xs leading-6 text-white/55">
        Stripe-hosted checkout keeps card handling out of this app and uses the
        server-validated cart total.
      </p>
      {errorMessage ? (
        <p className="mt-3 text-sm leading-6 text-rose-300">{errorMessage}</p>
      ) : null}
    </div>
  );
}
