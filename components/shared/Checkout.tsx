"use client";

import { useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const Checkout = ({
  plan,
  amount,
  credits,
  buyerId,
}: {
  plan: string;
  amount: number;
  credits: number;
  buyerId: string;
}) => {
  const { toast } = useToast();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);

    if (query.get("success")) {
      toast({
        title: "✅ Order placed!",
        description: "You will receive an email confirmation shortly.",
        duration: 5000,
        className: "bg-orange-100 border-l-4 border-orange-500 text-orange-900 font-medium",
      });
    }

    if (query.get("canceled")) {
      toast({
        title: "⚠️ Order canceled",
        description: "Feel free to browse and checkout when you’re ready.",
        duration: 5000,
        className: "bg-red-100 border-l-4 border-red-500 text-red-900 font-medium",
      });
    }
  }, []);

  const onCheckout = async () => {
    try {
      const transaction = { plan, amount, credits, buyerId };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction),
      });

      const data = await res.json();

      if (data?.url) {
        window.location.href = data.url;
      } else {
        toast({
          title: "❌ Checkout error",
          description: "Something went wrong while redirecting to Stripe.",
          duration: 5000,
          className: "bg-red-100 border-l-4 border-red-500 text-red-900 font-medium",
        });
      }
    } catch (err) {
      toast({
        title: "⚠️ Server error",
        description: "Please try again later.",
        duration: 5000,
        className: "bg-red-100 border-l-4 border-red-500 text-red-900 font-medium",
      });
    }
  };

  return (
    <section className="p-2">
      <Button
        type="button"
        onClick={onCheckout}
        className={cn(
          "w-full rounded-full px-6 py-3 font-semibold text-lg text-white shadow-lg transition-all duration-300 ease-in-out",
          "bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700",
          "hover:scale-[1.02] hover:shadow-xl hover:brightness-110 focus:ring-4 focus:ring-orange-300"
        )}
      >
        Buy Credit
      </Button>
    </section>
  );
};

export default Checkout;
