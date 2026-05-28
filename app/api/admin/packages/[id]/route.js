import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Destination from "@/models/Destination";
import Packages from "@/models/Packages";

// GET PACKAGE BY ID
export async function GET(req) {
  try {
    await connectDb();

    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (slug) {
      const pkg = await Packages.findOne({ slug }).populate("destination");
      return NextResponse.json([pkg], { status: 200 });
    }

    // default: return all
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

// UPDATE PACKAGE BY ID
export async function PUT(req, { params }) {
  try {
    await connectDb();

    const { id } = await params;
    const data = await req.json();

    // Validate destination
    if (data.destination) {
      const destination = await Destination.findById(data.destination);
      if (!destination) {
        return NextResponse.json(
          { error: "Invalid destination" },
          { status: 400 }
        );
      }
      data.destinationType = destination.category; // auto-inherit destination type (domestic/international)
    }

    // Filter packageType array to remove empty strings
    if (data.packageType && Array.isArray(data.packageType)) {
      data.packageType = data.packageType.filter((type) => type && type.trim() !== "");
      
      // Validate packageType is not empty
      if (data.packageType.length === 0) {
        return NextResponse.json(
          { error: "At least one package type must be selected" },
          { status: 400 }
        );
      }
    }

    // Auto-generate slug if name is updated
    if (data.name) {
      data.slug = data.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    // Check duplicate slug (avoid conflict)
    if (data.slug) {
      const exists = await Packages.findOne({
        slug: data.slug,
        _id: { $ne: id },
      });
      if (exists) {
        return NextResponse.json(
          { error: "Package with similar name already exists" },
          { status: 400 }
        );
      }
    }

    const updatedPackage = await Packages.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!updatedPackage) {
      return NextResponse.json(
        { message: "Package not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedPackage, { status: 200 });
  } catch (error) {
    console.error("Error updating package:", error.message);
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "Package name or slug already exists" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}

// DELETE PACKAGE BY ID
export async function DELETE(req, { params }) {
  try {
    await connectDb();

    const { id } = await params;

    const deletedPackage = await Packages.findByIdAndDelete(id);

    if (!deletedPackage) {
      return NextResponse.json(
        { message: "Package not found" },
        { status: 404 }
      );
    }

    await Packages.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "Package deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete package", details: error.message },
      { status: 500 }
    );
  }
}
