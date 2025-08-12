import { SignedIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CheckCircle2, XCircle, Zap, Crown, Star, Gift } from "lucide-react";
import Header from "@/components/shared/Header";
import { Button } from "@/components/ui/button";
import { plans } from "@/constants";
import { getUserByClerkId } from "@/lib/actions/user.actions";
import Checkout from "@/components/shared/Checkout";

const Credits = async () => {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await getUserByClerkId(userId);

  return (
    <>
      <Header
        title="Buy Credits"
        subtitle="Choose a credit package that suits your needs!"
      />

      <section className="relative py-16 px-4 max-w-7xl mx-auto">
        {/* Enhanced background accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-200px] right-[-200px] w-96 h-96 bg-gradient-to-br from-orange-500/12 via-orange-400/8 to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-[-200px] left-[-200px] w-96 h-96 bg-gradient-to-tr from-orange-400/12 via-orange-300/8 to-transparent rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10">
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => {
              const isPremium = plan.name === "Premium";
              const isPro = plan.name === "Pro";
              const isFree = plan.name === "Free";

              return (
                <li
                  key={plan.name}
                  className={`group transition-all duration-500 hover:scale-105 ${
                    isPremium ? "lg:-translate-y-4" : ""
                  }`}
                >
                  <div
                    className={`h-full rounded-2xl border overflow-hidden transition-all duration-500
                      ${
                        isPremium
                          ? "bg-white border-orange-200/60 shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/35"
                          : "bg-white border-gray-100 shadow-lg hover:shadow-xl hover:border-orange-100/50"
                      }`}
                  >
                    {/* Enhanced Premium Accent */}
                    {isPremium && (
                      <div className="relative">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-orange-600 to-red-500" />
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 blur-sm opacity-60" />
                      </div>
                    )}

                    {/* Enhanced Header */}
                    <div
                      className={`px-8 pt-10 pb-6 text-center relative ${
                        isPremium
                          ? "bg-gradient-to-br from-orange-50/90 via-orange-50/50 to-orange-100/40"
                          : isPro
                          ? "bg-gradient-to-br from-gray-50/90 via-gray-50/50 to-gray-100/30"
                          : "bg-gradient-to-br from-orange-25/90 via-orange-25/50 to-orange-50/30"
                      }`}
                    >
                      {isPremium && (
                        <div className="absolute -top-0 left-1/2 -translate-x-1/2">
                          <div className="relative">
                            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                              Most Popular
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur opacity-40 animate-pulse" />
                          </div>
                        </div>
                      )}

                      {/* Enhanced Plan Icon */}
                      <div
                        className={`mx-auto flex items-center justify-center w-16 h-16 rounded-2xl mb-4 relative transition-all duration-300 group-hover:scale-110 ${
                          isPremium
                            ? "bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-500/30"
                            : isPro
                            ? "bg-gradient-to-br from-orange-400 to-orange-500 shadow-lg shadow-orange-400/25"
                            : "bg-gradient-to-br from-gray-400 to-gray-500 shadow-lg shadow-gray-400/25"
                        }`}
                      >
                        {/* Icon glow effect */}
                        <div className={`absolute inset-0 rounded-2xl blur-md opacity-40 ${
                          isPremium ? "bg-gradient-to-br from-orange-500 to-red-500" :
                          isPro ? "bg-gradient-to-br from-orange-400 to-orange-500" :
                          "bg-gradient-to-br from-gray-400 to-gray-500"
                        }`} />
                        
                        <div className="relative z-10">
                          {isPremium && <Crown size={28} className="text-white drop-shadow-sm" />}
                          {isPro && <Star size={28} className="text-white drop-shadow-sm" />}
                          {isFree && <Gift size={28} className="text-white drop-shadow-sm" />}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-1 tracking-tight">
                        {plan.name}
                      </h3>
                      <div className="mb-3">
                        <span className="text-4xl font-black text-gray-900 tracking-tight">
                          ${plan.price}
                        </span>
                        {plan.price > 0 && (
                          <span className="ml-1 text-gray-500 text-sm font-medium">
                            /one-time
                          </span>
                        )}
                      </div>

                      <div
                        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                          isPremium
                            ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25"
                            : "bg-orange-100 text-orange-700 border border-orange-200 hover:bg-orange-50"
                        }`}
                      >
                        <Zap size={14} /> {plan.credits} Credits
                      </div>
                    </div>

                    {/* Enhanced Body */}
                    <div className="px-8 py-6">
                      <ul className="space-y-3 mb-8">
                        {plan.inclusions.map((inc) => (
                          <li
                            key={plan.name + inc.label}
                            className="flex items-start gap-3"
                          >
                            <div
                              className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200 ${
                                inc.isIncluded
                                  ? "bg-orange-100 border border-orange-200/50"
                                  : "bg-gray-100 border border-gray-200/50"
                              }`}
                            >
                              {inc.isIncluded ? (
                                <CheckCircle2
                                  size={14}
                                  className="text-orange-600"
                                />
                              ) : (
                                <XCircle size={14} className="text-gray-400" />
                              )}
                            </div>
                            <span
                              className={`text-sm leading-relaxed ${
                                inc.isIncluded
                                  ? "text-gray-700 font-medium"
                                  : "text-gray-400 line-through"
                              }`}
                            >
                              {inc.label}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {isFree ? (
                        <Button
                          variant="outline"
                          className="w-full h-12 font-semibold rounded-xl border-2 border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300"
                        >
                          Free Consumable
                        </Button>
                      ) : (
                        <SignedIn>
                          <div
                            className={`w-full rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                              isPremium
                                ? "bg-gradient-to-r from-orange-500 to-red-500 shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35"
                                : "bg-gradient-to-r from-orange-400 to-orange-500 shadow-lg shadow-orange-400/20 hover:shadow-xl hover:shadow-orange-400/30"
                            }`}
                          >
                            <Checkout
                              plan={plan.name}
                              amount={plan.price}
                              credits={plan.credits}
                              buyerId={user._id}
                            />
                          </div>
                        </SignedIn>
                      )}
                    </div>

                    {/* Subtle hover glow */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/3 via-transparent to-orange-600/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Enhanced CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-50 to-orange-25 rounded-full border border-orange-200 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="p-1.5 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full">
                <Zap className="text-white" size={16} />
              </div>
              <p className="text-orange-700 text-sm font-medium">
                Need more credits? Contact us for custom enterprise packages
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Credits;