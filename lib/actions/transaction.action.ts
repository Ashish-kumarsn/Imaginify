"use server";

import { redirect } from "next/navigation";
import Stripe from "stripe";

import { handleError } from "../utils";
import { connectToDatabase } from "../database/mongoose";
import Transaction from "../database/models/transaction.model";
import { getUserByClerkId } from "./user.actions";

// Add these interfaces
interface CheckoutTransactionParams {
  buyerId: string;
  amount: number | string;
  plan: string;
  credits: number;
}

interface CreateTransactionParams {
  stripeId: string;
  amount: number;
  plan: string;
  credits: number;
  buyerId: string;
  createdAt?: Date;
}

// 1️⃣ Create Stripe Checkout Session
export async function checkoutCredits(transaction: CheckoutTransactionParams) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2023-10-16",
    });

    const user = await getUserByClerkId(transaction.buyerId);
    if (!user || !user._id) {
      throw new Error("User not found");
    }

    const mongoUserId = user._id.toString();
    const amount = Number(transaction.amount) * 100;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: amount,
            product_data: {
              name: transaction.plan,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        plan: transaction.plan,
        credits: String(transaction.credits),
        buyerId: mongoUserId,
      },
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/profile?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/profile?canceled=true`,
    });

    if (!session.url) {
      throw new Error("Stripe session creation failed.");
    }

    redirect(session.url);
  } catch (error) {
    handleError(error);
  }
}

// 2️⃣ Save Transaction to DB (NO credit update here!)
export async function createTransaction(transaction: CreateTransactionParams) {
  try {
    await connectToDatabase();

    const newTransaction = await Transaction.create({
      stripeId: transaction.stripeId,
      amount: transaction.amount,
      plan: transaction.plan,
      credits: transaction.credits,
      buyer: transaction.buyerId,
      createdAt: transaction.createdAt,
    });

    return JSON.parse(JSON.stringify(newTransaction));
  } catch (error) {
    handleError(error);
  }
}
