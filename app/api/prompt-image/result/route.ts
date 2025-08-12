import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { predictionId } = await req.json();

  try {
    const res = await fetch(`https://api.replicate.com/v1/predictions/${predictionId}`, {
      headers: {
        Authorization: `Token ${process.env.REPLICATE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();

    if (data.status === "succeeded") {
      return NextResponse.json({ imageUrl: data.output?.[0] });
    }

    if (data.status === "failed") {
      return NextResponse.json({ error: "Image generation failed" }, { status: 500 });
    }

    return NextResponse.json({ status: data.status });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Something went wrong" }, { status: 500 });
  }
}
