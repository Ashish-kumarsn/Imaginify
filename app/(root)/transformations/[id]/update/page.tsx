import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import Header from "@/components/shared/Header";
import TransformationForm from "@/components/shared/TransformationForm";
import { transformationTypes } from "@/constants";
import { getUserById } from "@/lib/actions/user.actions";
import { getImageById } from "@/lib/actions/image.actions";

// ✅ Fixed interface for Next.js 15.3.4
interface PageProps {
  params: Promise<{ id: string }>;
}

// ✅ Add missing TransformationTypeKey import or define it
type TransformationTypeKey = keyof typeof transformationTypes;

const Page = async ({ params }: PageProps) => {
  // ✅ Await params since it's a Promise in Next.js 15+
  const resolvedParams = await params;
  const { id } = resolvedParams;

  // ✅ Get Clerk userId with await
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  // ✅ Fetch user and image data
  const user = await getUserById(userId);
  if (!user || !user._id) {
    console.error("User not found");
    redirect("/sign-in");
  }

  const image = await getImageById(id);
  if (!image) {
    console.error("Image not found");
    redirect("/");
  }

  // ✅ Safely get transformation type config
  const transformation =
    transformationTypes[image.transformationType as TransformationTypeKey];

  return (
    <>
      <Header title={transformation.title} subtitle={transformation.subTitle} />

      <section className="mt-10">
        <TransformationForm
          action="Update"
          userId={user._id}
          type={image.transformationType as TransformationTypeKey}
          creditBalance={user.creditBalance ?? 0}
          config={image.config}
          data={image}
        />
      </section>
    </>
  );
};

export default Page;