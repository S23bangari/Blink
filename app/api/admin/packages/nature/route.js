import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const naturePackages = await Packages.find({ packageType: { $in: ["nature"] } }).populate("destination");
    return NextResponse.json(naturePackages, { status: 200 });
  } catch (error) {
    console.error("Error fetching nature packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}