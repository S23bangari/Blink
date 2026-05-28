import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const honeymoonPackages = await Packages.find({ packageType: { $in: ["honeymoon"] } }).populate("destination");
    return NextResponse.json(honeymoonPackages, { status: 200 });
  } catch (error) {
    console.error("Error fetching honeymoon packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}