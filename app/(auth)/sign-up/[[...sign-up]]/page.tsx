import { SignUp } from "@clerk/nextjs";

const SignUpPage = () => {
  return (
    <div className="flex flex-col items-center w-full max-w-md p-8 rounded-xl shadow-lg bg-dark-2 border border-dark-4">
      <h1 className="text-2xl font-semibold text-black mb-2">Create Account</h1>
      <p className="text-sm text-gray-400 mb-6 text-center">
        Sign up to start your journey with us
      </p>
      <SignUp path="/sign-up" />
    </div>
  );
};

export default SignUpPage;
