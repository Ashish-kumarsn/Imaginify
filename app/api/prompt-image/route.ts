// app/api/prompt-image/route.ts

import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { addImage } from "@/lib/actions/image.actions";
import { auth } from "@clerk/nextjs/server";
import type { IImageInput } from "../../../lib/database/models/image.model";
import { Buffer } from "buffer"; // Import Buffer explicitly

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  const { prompt } = await req.json();

  if (!userId || !prompt) {
    return NextResponse.json(
      { error: "Prompt and userId required." },
      { status: 400 }
    );
  }

  try {
    // Step 1: Generate image using Hugging Face API
    const hfResponse = await fetch(
      "https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: prompt }),
      }
    );

    if (!hfResponse.ok) {
      const error = await hfResponse.json();
      return NextResponse.json(
        { error: error?.error || "Failed to generate image." },
        { status: 400 }
      );
    }

    const arrayBuffer = await hfResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Step 2: Upload to Cloudinary
    const uploadResult = await new Promise<{
      public_id: string;
      secure_url: string;
      width: number;
      height: number;
    }>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "imaginify" }, (error, result) => {
          if (error || !result) return reject(error);
          resolve(result);
        })
        .end(buffer);
    });

    // Step 3: Save image details in MongoDB
    const newImage = await addImage({
      image: {
        title: prompt,
        transformationType: "prompt-image",
        publicId: uploadResult.public_id,
        secureURL: uploadResult.secure_url,
        width: uploadResult.width,
        height: uploadResult.height,
        prompt,
        tags: prompt
          .toLowerCase()
          .split(" ")
          .filter((tag: string) => tag.trim().length > 0)
          .slice(0, 10),
      } as IImageInput, // Cast to IImageInput explicitly
      userId,
      path: "/",
    });

    return NextResponse.json({
      imageUrl: uploadResult.secure_url,
      imageId: newImage._id,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
