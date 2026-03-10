"use client";

import { useState, useTransition } from "react";

import { useCart } from "./cart-provider";

export function CheckoutButton() {
  const { items } = useCart();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <div>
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
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-gold)] px-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-bg-app)] transition-all duration-200 hover:bg-[var(--color-gold-hover)] hover:-translate-y-px hover:shadow-[0_8px_28px_rgba(212,168,83,0.2)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        {isPending ? "Redirecting..." : "Secure Checkout"}
      </button>
      {errorMessage ? (
        <p className="mt-3 text-sm leading-6 text-rose-300">{errorMessage}</p>
      ) : null}
    </div>
  );
}
