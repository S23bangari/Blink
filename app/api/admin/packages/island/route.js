import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const islandPackages = await Packages.find({ packageType: { $in: ["island"] } }).populate("destination");
    return NextResponse.json(islandPackages, { status: 200 });
  } catch (error) {
    console.error("Error fetching island packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}