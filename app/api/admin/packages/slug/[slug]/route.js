import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET(req, { params }) {
  try {
    await connectDb();

    const { slug } = await params;

    const pkg = await Packages.findOne({ slug }).populate("destination");

    if (!pkg) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    return NextResponse.json(pkg, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
