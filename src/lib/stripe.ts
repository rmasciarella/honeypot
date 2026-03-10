import Stripe from "stripe";

let stripeClient: Stripe | null = null;

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey, {
      apiVersion: Stripe.API_VERSION as Stripe.LatestApiVersion,
      maxNetworkRetries: 2,
      appInfo: {
        name: "honeypot-next-storefront",
        version: "0.1.0",
      },
    });
  }

  return stripeClient;
}

export function resolveAppUrl(requestUrl?: string) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/$/, "");
  }

  if (requestUrl) {
    return new URL(requestUrl).origin;
  }

  return "http://localhost:3000";
}

export function formatStripeAmount(amount: number | null | undefined) {
  if (typeof amount !== "number") {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: amount % 100 === 0 ? 0 : 2,
  }).format(amount / 100);
}
