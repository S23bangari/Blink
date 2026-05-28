import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import HeroSlide from "@/models/HeroSlide";

export async function GET() {
  try {
    await connectDb();
    const slides = await HeroSlide.find().sort({ createdAt: -1 });
    return NextResponse.json(slides, { status: 200 });
  } catch (error) {
    console.error("Error fetching slides:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
    const data  = await request.json();
    try {
        const newSlide = new HeroSlide(data);
        await connectDb();
        await newSlide.save();
        return NextResponse.json(newSlide, {status:201});
    } catch (error) {
        console.error("Error creating slide:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}