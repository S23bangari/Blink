import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Destination from "@/models/Destination";

export async function GET(req) {
  try {
    await connectDb();

    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    // If slug is provided -> fetch single destination
    if (slug) {
      const destination = await Destination.find({ slug });

      return NextResponse.json(destination, { status: 200 });
    }

    // Otherwise fetch all
    const destinations = await Destination.find();
    return NextResponse.json(destinations, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await connectDb();

    const data = await req.json();

    // Auto generate slug
    const slug = data.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const newDestination = new Destination({
      ...data,
      slug,
    });

    const saved = await newDestination.save();

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    // Duplicate key (name/slug already exists)
    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Destination already exists" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
