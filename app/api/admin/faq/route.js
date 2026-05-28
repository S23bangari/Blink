import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Faq from "@/models/Faq";

export async function GET() {
  try {
    await connectDb();
    const faqs = await Faq.find().sort({ createdAt: -1 });
    return NextResponse.json({ faqs }, { status: 200 });
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { question, answer } = await request.json();
    if (!question || !answer) {
      return NextResponse.json(
        { error: "Question and answer are required" },
        { status: 400 }
      );
    }
    await connectDb();

    const newFaq = new Faq({ question, answer });
    await newFaq.save();
    return NextResponse.json({ message: "FAQ created successfully" }, { status: 201 });
  } catch (error) {
    console.error("Error creating FAQ:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}