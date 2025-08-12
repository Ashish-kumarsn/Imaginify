// app/api/checkout/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

import { getUserByClerkId } from "@/lib/actions/user.actions";
import { handleError } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { plan, amount, credits, buyerId } = body;

    // ✅ Updated to latest Stripe API version
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

    const user = await getUserByClerkId(buyerId);
    const mongoUserId = user._id.toString();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: amount * 100,
            product_data: {
              name: plan,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        plan,
        credits: String(credits),
        buyerId: mongoUserId,
      },
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/profile?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/profile?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    handleError(error);
    return NextResponse.json({ error: "Checkout session creation failed." }, { status: 500 });
  }
}