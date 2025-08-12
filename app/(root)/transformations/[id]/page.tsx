import { auth } from "@clerk/nextjs/server";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import Header from "@/components/shared/Header";
import TransformedImage from "@/components/shared/TransformedImage";
import { Button } from "@/components/ui/button";
import { getImageById } from "@/lib/actions/image.actions";
import { getImageSize } from "@/lib/utils";
import { DeleteConfirmation } from "@/components/shared/DeleteConfirmation";

// ✅ Fixed interface for Next.js 15.3.4
interface PageProps {
  params: Promise<{ id: string }>;
}

const ImageDetails = async ({ params }: PageProps) => {
  // ✅ Await params since it's a Promise in Next.js 15+
  const resolvedParams = await params;
  const { id } = resolvedParams;
  
  const { userId } = await auth();

  if (!id) {
    console.error("Missing image ID");
    redirect("/");
  }

  const image = await getImageById(id);

  if (!image) {
    console.error("Image not found");
    redirect("/");
  }

  return (
    <div className="pl-8 pr-4"> {/* Added left padding to avoid hugging sidebar */}
      <Header title={image.title} />

      {/* Image Meta Info */}
      <section className="mt-6 flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600 shadow-sm">
          <span>Transformation:</span>
          <span className="capitalize">{image.transformationType}</span>
        </div>

        {image.prompt && (
          <div className="flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600 shadow-sm">
            <span>Prompt:</span>
            <span className="capitalize">{image.prompt}</span>
          </div>
        )}

        {image.color && (
          <div className="flex items-center gap-2 rounded-full bg-pink-50 px-4 py-2 text-sm font-medium text-pink-600 shadow-sm">
            <span>Color:</span>
            <span className="capitalize">{image.color}</span>
          </div>
        )}

        {image.aspectRatio && (
          <div className="flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-sm font-medium text-green-600 shadow-m">
            <span>Aspect Ratio:</span>
            <span className="capitalize">{image.aspectRatio}</span>
          </div>
        )}
      </section>

      {/* Image Comparison Section */}
      <section className="mt-10 border-t border-gray-200 pt-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Original Image */}
          <div className="rounded-2xl bg-white p-4 shadow-md hover:shadow-lg transition-all duration-200">
            <h3 className="mb-4 text-lg font-semibold text-gray-800 border-b pb-2">
              Original
            </h3>
            <Image
              width={getImageSize(image.transformationType, image, "width")}
              height={getImageSize(image.transformationType, image, "height")}
              src={image.secureURL}
              alt={image.title || "Original Image"}
              className="w-full rounded-lg object-cover"
            />
          </div>

          {/* Transformed Image */}
          <div className="rounded-2xl bg-white p-4 shadow-md hover:shadow-lg transition-all duration-200">
            <h3 className="mb-4 text-lg font-semibold text-gray-800 border-b pb-2">
              Transformed
            </h3>
            <TransformedImage
              image={image}
              type={image.transformationType}
              title={image.title}
              isTransforming={false}
              transformationConfig={image.config}
              hasDownload={true}
            />
          </div>
        </div>

        {/* Owner Actions */}
        {userId === image.author.clerkId && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              type="button"
              className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white shadow-md"
            >
              <Link href={`/transformations/${image._id}/update`}>
                Update Image
              </Link>
            </Button>
            <DeleteConfirmation imageId={image._id} />
          </div>
        )}
      </section>
    </div>
  );
};

export default ImageDetails;