import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const wildlifePackages = await Packages.find({ packageType: { $in: ["wildlife"] } }).populate("destination");
    return NextResponse.json(wildlifePackages, { status: 200 });
  } catch (error) {
    console.error("Error fetching wildlife packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
};