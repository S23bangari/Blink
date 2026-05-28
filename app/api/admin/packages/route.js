import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";
import Destination from "@/models/Destination";

// GET ALL PACKAGES
export async function GET() {
  try {
    await connectDb();
    const packages = await Packages.find().populate("destination");
    return NextResponse.json(packages, { status: 200 });
  } catch (error) {
    console.error("Error fetching packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}

// CREATE NEW PACKAGE
export async function POST(req) {
  try {
    await connectDb();

    const data = await req.json();

    // Validate destination
    const destination = await Destination.findById(data.destination);
    if (!destination) {
      return NextResponse.json(
        { message: "Invalid destination" },
        { status: 400 }
      );
    }

    // Filter packageType array to remove empty strings
    const packageType = Array.isArray(data.packageType)
      ? data.packageType.filter((type) => type && type.trim() !== "")
      : [];

    // Validate packageType is not empty
    if (!packageType || packageType.length === 0) {
      return NextResponse.json(
        { message: "At least one package type must be selected" },
        { status: 400 }
      );
    }

    // Auto-generate slug
    const slug = data.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    // Check if slug already exists
    const existing = await Packages.findOne({ slug });
    if (existing) {
      return NextResponse.json(
        { message: "Package with similar name already exists" },
        { status: 400 }
      );
    }

    const newPackage = new Packages({
      ...data,
      slug,
      destinationType: destination.category, // auto-inherit destination type (domestic/international)
      packageType, // ensure packageType is properly filtered
    });

    const saved = await newPackage.save();

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("Error creating package:", error.message);
    // Unique constraint error
    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Package name or slug already exists" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
