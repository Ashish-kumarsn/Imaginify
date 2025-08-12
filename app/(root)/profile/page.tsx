import { currentUser } from "@clerk/nextjs/server";
import Image from "next/image";
import { redirect } from "next/navigation";

import { Collection } from "@/components/shared/Collection";
import Header from "@/components/shared/Header";
import { getUserImages } from "@/lib/actions/image.actions";
import { getUserById } from "@/lib/actions/user.actions";

// ✅ Fixed interface for Next.js 15.3.4
interface SearchParamProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const Profile = async ({ searchParams }: SearchParamProps) => {
  // ✅ Await searchParams since it's a Promise in Next.js 15+
  const resolvedSearchParams = await searchParams;
  const rawPage = resolvedSearchParams?.page;
  const page = typeof rawPage === "string" ? Number(rawPage) : 1;

  // Ensure user is logged in
  const user = await currentUser();
  if (!user) redirect("/sign-in");

  // Fetch DB user
  const dbUser = await getUserById(user.id);
  if (!dbUser || !dbUser._id) {
    console.error("User not found in DB");
    redirect("/sign-in");
  }

  // Fetch user images
  const images = await getUserImages({ page, userId: dbUser._id });

  return (
    <>
      <Header title="Profile" />

      {/* Stats Section */}
      <section className="grid gap-6 sm:grid-cols-2 mt-8">
        {/* Credits Card */}
        <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300">
          <p className="text-sm font-medium text-gray-500">Credits Available</p>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50">
              <Image
                src="/assets/icons/coins.svg"
                alt="credits icon"
                width={28}
                height={28}
              />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              {dbUser.creditBalance ?? 0}
            </h2>
          </div>
        </div>

        {/* Image Manipulations Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300">
          <p className="text-sm font-medium text-gray-500">
            Image Manipulations Done
          </p>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-50">
              <Image
                src="/assets/icons/photo.svg"
                alt="photos icon"
                width={28}
                height={28}
              />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              {images?.data?.length ?? 0}
            </h2>
          </div>
        </div>
      </section>

      {/* User Gallery */}
      <section className="mt-12 md:mt-16">
        <Collection
          images={images?.data || []}
          totalPages={images?.totalPages || 1}
          page={page}
        />
      </section>
    </>
  );
};

export default Profile;