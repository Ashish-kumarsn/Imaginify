/* eslint-disable camelcase */
import { createTransaction } from "@/lib/actions/transaction.action";
import { updateCredits } from "@/lib/actions/user.actions";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

export async function POST(request: Request) {
  console.log("🔥 Webhook Hit");

  const body = await request.text();
  const signature = request.headers.get("stripe-signature")!;
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, endpointSecret);
    console.log("✅ Event Verified:", event.type);
  } catch (err: any) {
    console.error("❌ Webhook verification failed:", err.message);
    return NextResponse.json({ message: "Webhook error", error: err.message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    console.log("📦 Session completed:", {
      id: session.id,
      metadata: session.metadata,
      amount_total: session.amount_total,
    });

    const buyerId = session.metadata?.buyerId;
    const plan = session.metadata?.plan;
    const credits = Number(session.metadata?.credits || 0);

    if (!buyerId || !plan) {
      console.warn("⚠️ Missing buyerId or plan in metadata");
      return NextResponse.json({ error: "Invalid session metadata" }, { status: 400 });
    }

    const transaction = {
      stripeId: session.id,
      amount: session.amount_total ? session.amount_total / 100 : 0,
      plan,
      credits,
      buyerId,
      createdAt: new Date(),
    };

    try {
      const result = await createTransaction(transaction);
      console.log("✅ Transaction saved:", result?._id);

      if (buyerId && credits > 0) {
        const updated = await updateCredits(buyerId, credits);
        console.log("✅ User credits updated:", updated?.creditBalance);
      }

      return NextResponse.json({ message: "Transaction processed" });
    } catch (error) {
      console.error("❌ DB Error:", error);
      return NextResponse.json({ error: "Error creating transaction" }, { status: 500 });
    }
  }

  console.log("ℹ️ Unhandled event type:", event.type);
  return new Response("Unhandled event type", { status: 200 });
}
