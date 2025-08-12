import { Collection } from "@/components/shared/Collection";
import { navLinks } from "@/constants";
import { getUserImages } from "@/lib/actions/image.actions";
import { getUserById } from "@/lib/actions/user.actions";
import { auth } from "@clerk/nextjs/server";

// ✅ Fixed type for Next.js 15.3.4 App Router
interface PageProps {
  params?: Promise<any>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

const Home = async ({ searchParams }: PageProps) => {
  const { userId } = await auth();

  // ✅ Await searchParams since it's a Promise in Next.js 15+
  const resolvedSearchParams = searchParams ? await searchParams : {};

  const pageParam = Array.isArray(resolvedSearchParams?.page)
    ? resolvedSearchParams.page[0]
    : resolvedSearchParams?.page;

  const queryParam = Array.isArray(resolvedSearchParams?.query)
    ? resolvedSearchParams.query[0]
    : resolvedSearchParams?.query;

  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const searchQuery = queryParam || "";

  // Not logged in — show landing page
  if (!userId) {
    return (
      <section className="flex-center min-h-screen flex-col gap-6 px-4 text-center bg-gradient-to-b from-orange-50 to-white">
        <img
          src="/assets/images/logo-text.svg"
          alt="Imaginify Logo"
          className="w-48 drop-shadow-md"
        />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          Unleash Your Creative Vision with{" "}
          <span className="text-orange-500">Imaginify</span>
        </h1>

        <p className="text-gray-700 max-w-md leading-relaxed">
          Transform your imagination into stunning images using AI.
          Sign in to get started for free.
        </p>

        <a
          href="/sign-in"
          className="mt-4 inline-block rounded-full bg-orange-500 px-8 py-3 text-white font-semibold shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all"
        >
          Login to Get Started
        </a>
      </section>
    );
  }

  // Logged in — fetch images and show dashboard
  const mongoUser = await getUserById(userId);

  const images = await getUserImages({
    userId: mongoUser._id,
    page,
    searchQuery,
  });

  return (
    <>
      <section className="home pl-8">
        <h1 className="home-heading text-orange-500">
          Unleash Your Creative Vision with Imaginify
        </h1>

        <ul className="flex-center w-full gap-16 mt-6">
          {navLinks.slice(1, 5).map((link) => (
            <li key={link.route} className="flex-center flex-col gap-2 group">
              <a
                href={link.route}
                className="flex-center w-fit rounded-full bg-white p-4 shadow-md border border-orange-100 group-hover:bg-orange-50 transition"
              >
                <img
                  src={link.icon}
                  alt="icon"
                  width={28}
                  height={28}
                  className="transition-transform group-hover:scale-110"
                />
              </a>
              <p className="p-14-medium text-center text-gray-900 group-hover:text-orange-500 transition">
                {link.label}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sm:mt-12 pl-8">
        <Collection
          hasSearch={true}
          images={images?.data}
          totalPages={images?.totalPages}
          page={page}
        />
      </section>
    </>
  );
};

export default Home;