import type { Metadata } from "next";
import Link from "next/link";

import { ClearCartOnMount } from "@/components/storefront/clear-cart-on-mount";
import { StorefrontShell } from "@/components/storefront/storefront-shell";
import { formatStripeAmount, getStripe } from "@/lib/stripe";
import { getAllProducts } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "Checkout Success | Honeypot Las Vegas",
  description: "Stripe checkout success state for the Honeypot Las Vegas storefront.",
};

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

interface CheckoutSuccessPageProps {
  searchParams: Promise<{
    session_id?: string;
  }>;
}

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const allProducts = await getAllProducts();
  const { session_id: sessionId } = await searchParams;
  let summary:
    | {
        amountTotal: string | null;
        email: string | null;
      }
    | null = null;

  if (sessionId && process.env.STRIPE_SECRET_KEY) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(sessionId);
      summary = {
        amountTotal: formatStripeAmount(session.amount_total),
        email:
          session.customer_details?.email ?? session.customer_email ?? null,
      };
    } catch (error) {
      console.error("stripe.checkout.success_lookup_failed", error);
    }
  }

  return (
    <StorefrontShell
      products={allProducts}
      announcement="Stripe returned a successful checkout session."
    >
      <ClearCartOnMount />
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <section className="rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,25,0.96),rgba(10,10,15,0.98))] p-8 sm:p-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-gold)]">
            Payment received
          </p>
          <h1 className="mt-4 font-heading text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] text-white">
            Checkout is complete.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
            Stripe confirmed the payment flow. Order fulfillment should be driven by
            the webhook handler, not only this redirect page.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">
                Amount
              </p>
              <p className="mt-3 text-2xl text-white">
                {summary?.amountTotal ?? "Available in Stripe dashboard"}
              </p>
            </article>
            <article className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">
                Customer email
              </p>
              <p className="mt-3 text-2xl text-white">
                {summary?.email ?? "Captured by Stripe Checkout"}
              </p>
            </article>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/collections/all"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-gold)] px-7 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-bg-app)]"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm uppercase tracking-[0.2em] text-white"
            >
              Return Home
            </Link>
          </div>
        </section>
      </main>
    </StorefrontShell>
  );
}
