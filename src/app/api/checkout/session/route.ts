import { NextResponse } from "next/server";

import { getStripe, resolveAppUrl } from "@/lib/stripe";
import { getAllProducts } from "@/lib/storefront";

export const runtime = "nodejs";

interface CheckoutRequestBody {
  items?: Array<{
    handle?: string;
    quantity?: number;
  }>;
}

function buildError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let payload: CheckoutRequestBody;

  try {
    payload = (await request.json()) as CheckoutRequestBody;
  } catch {
    return buildError("Invalid request payload.");
  }

  const requestedItems = payload.items ?? [];

  if (requestedItems.length === 0) {
    return buildError("Your cart is empty.");
  }

  const allProducts = await getAllProducts();
  const productMap = new Map(allProducts.map((product) => [product.handle, product]));

  const lineItems = requestedItems.map((item) => {
    const handle = item.handle?.trim();
    const quantity = Math.max(1, Math.min(10, Math.trunc(item.quantity ?? 1)));
    const product = handle ? productMap.get(handle) : null;

    if (!product) {
      return null;
    }

    return {
      quantity,
      price_data: {
        currency: "usd",
        product_data: {
          name: product.title,
          description: product.excerpt,
          images: product.imageUrl ? [product.imageUrl] : [],
          metadata: {
            handle: product.handle,
            collection: product.primaryCollectionSlug,
          },
        },
        unit_amount: product.priceCents,
      },
    };
  });

  if (lineItems.some((item) => item === null)) {
    return buildError(
      "One or more items in the cart are no longer available. Refresh the cart and try again.",
      409,
    );
  }

  const checkoutLineItems = lineItems.filter(
    (item): item is NonNullable<(typeof lineItems)[number]> => Boolean(item),
  );

  const stripe = getStripe();
  const appUrl = resolveAppUrl(request.url);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_creation: "always",
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      phone_number_collection: {
        enabled: true,
      },
      line_items: checkoutLineItems,
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout/cancelled`,
      metadata: {
        item_count: String(
          checkoutLineItems.reduce(
            (count, item) => count + (item.quantity ?? 0),
            0,
          ),
        ),
        cart_handles: requestedItems
          .map((item) => item.handle)
          .filter(Boolean)
          .join(",")
          .slice(0, 400),
      },
    });

    if (!session.url) {
      return buildError("Stripe did not return a checkout URL.", 502);
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("stripe.checkout.session_failed", error);
    return buildError("Unable to start checkout right now.", 500);
  }
}
