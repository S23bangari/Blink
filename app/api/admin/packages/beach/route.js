import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const beachPackages = await Packages.find({ packageType: { $in: ["beach"] } }).populate("destination");
    return NextResponse.json(beachPackages, { status: 200 });
  }
    catch (error) {
    console.error("Error fetching beach packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}