import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const advanturPackage = await Packages.find({
      packageType: "adventure",
    }).populate("destination");
    return NextResponse.json(advanturPackage, { status: 200 });
  } catch (error) {
    console.error("Error fetching adventure packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
