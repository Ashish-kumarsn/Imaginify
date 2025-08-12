"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const InsufficientCreditsModal = () => {
  const router = useRouter();

  return (
    <AlertDialog defaultOpen>
      <AlertDialogContent className="max-w-md rounded-xl border border-orange-300 bg-white shadow-lg">
        <AlertDialogHeader>
          <div className="flex-between mb-4">
            <p className="p-16-semibold text-orange-700">Insufficient Credits</p>
            <AlertDialogCancel
              className="border-0 p-0 hover:bg-transparent"
              onClick={() => router.push("/profile")}
              aria-label="Close"
            >
              <Image
                src="/assets/icons/close.svg"
                alt="Close"
                width={24}
                height={24}
                className="cursor-pointer hover:brightness-75 transition"
              />
            </AlertDialogCancel>
          </div>

          <div className="flex justify-center mb-6">
            <Image
              src="/assets/images/stacked-coins.png"
              alt="Credit coins"
              width={400}
              height={100}
              className="object-contain"
              priority
            />
          </div>

          <AlertDialogTitle className="p-24-bold text-orange-800 text-center">
            Oops... Looks like you&#39;ve run out of free credits!
          </AlertDialogTitle>

          <AlertDialogDescription className="p-16-regular py-4 text-center text-orange-600">
            No worries — you can keep enjoying our services by grabbing more credits.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex gap-4 flex-col sm:flex-row">
          <AlertDialogCancel
            className="button w-full bg-orange-100 text-orange-700 hover:bg-orange-200 transition rounded-full"
            onClick={() => router.push("/profile")}
          >
            No, Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            className="button w-full bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white hover:brightness-110 transition rounded-full"
            onClick={() => router.push("/credits")}
          >
            Yes, Proceed
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
