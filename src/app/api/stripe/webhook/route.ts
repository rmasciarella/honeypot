import { NextResponse } from "next/server";
import Stripe from "stripe";

import { formatStripeAmount, getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

function logCheckoutEvent(session: Stripe.Checkout.Session) {
  console.info("stripe.checkout.completed", {
    sessionId: session.id,
    customerEmail:
      session.customer_details?.email ?? session.customer_email ?? null,
    amountTotal: formatStripeAmount(session.amount_total),
    paymentStatus: session.payment_status,
    metadata: session.metadata,
  });
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return NextResponse.json(
      { error: "Missing STRIPE_WEBHOOK_SECRET" },
      { status: 500 },
    );
  }

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing Stripe signature header" },
      { status: 400 },
    );
  }

  const payload = await request.text();
  const stripe = getStripe();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    console.error("stripe.webhook.signature_failed", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed":
      logCheckoutEvent(event.data.object as Stripe.Checkout.Session);
      break;
    case "checkout.session.async_payment_failed":
      console.warn("stripe.checkout.async_payment_failed", {
        sessionId: (event.data.object as Stripe.Checkout.Session).id,
      });
      break;
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
