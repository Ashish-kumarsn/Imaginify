import { SignIn } from "@clerk/nextjs";
import Image from "next/image";

const SignInPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-dark-1 to-dark-2 px-4">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <Image
          src="/assets/images/logo-text.svg"
          alt="Imaginify Logo"
          width={220}
          height={40}
          className="mb-10"
        />
      </div>

      {/* Sign In Container */}
      <div className="w-full max-w-md rounded-xl bg-dark-2 p-6 shadow-lg border border-dark-4 hover:border-primary transition-all duration-300">
        <h1 className="text-2xl font-semibold text-black text-center mb-6">
          Welcome Back
        </h1>
        <p className="text-center text-gray-400 text-sm mb-6">
          Sign in to continue creating with <span className="text-primary font-medium">Imaginify</span>
        </p>
        <SignIn path="/sign-in" />
      </div>

      {/* Footer */}
      <p className="mt-8 text-gray-500 text-xs text-center">
        © {new Date().getFullYear()} Imaginify. All rights reserved.
      </p>
    </div>
  );
};

export default SignInPage;
