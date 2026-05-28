import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Destination from "@/models/Destination";

// GET SINGLE DESTINATION
export async function GET(req, { params }) {
  try {
    await connectDb();

    const { id } = await params;

    const destination = await Destination.findById(id);
    if (!destination) {
      return NextResponse.json(
        { error: "Destination not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(destination, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch destination", details: error.message },
      { status: 500 }
    );
  }
}

// UPDATE DESTINATION
export async function PUT(req, { params }) {
  try {
    await connectDb();

    const data = await req.json();
    const { id } = await params;

    // Auto-generate slug if name was updated
    if (data.name) {
      data.slug = data.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    const updatedDestination = await Destination.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!updatedDestination) {
      return NextResponse.json(
        { error: "Destination not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedDestination, { status: 200 });
  } catch (error) {
    // Duplicate name or slug
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "Destination name or slug already exists" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to update destination", details: error.message },
      { status: 500 }
    );
  }
}

// DELETE DESTINATION
export async function DELETE(req, { params }) {
  try {
    await connectDb();

    const { id } = await params;

    const destination = await Destination.findById(id);
    if (!destination) {
      return NextResponse.json(
        { error: "Destination not found" },
        { status: 404 }
      );
    }

    await Destination.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "Destination deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete destination", details: error.message },
      { status: 500 }
    );
  }
}
