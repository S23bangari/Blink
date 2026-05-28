import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const upcomingPackages = await Packages.find({ packageType: { $in: ["upcoming"] } }).populate("destination");
    return NextResponse.json(upcomingPackages, { status: 200 });
  } catch (error) {
    console.error("Error fetching upcoming packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}