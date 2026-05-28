import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
  try {
    await connectDb();
    const hillStationPackages = await Packages.find({ packageType: { $in: ["hill-station"] } }).populate("destination");
    return NextResponse.json(hillStationPackages, { status: 200 });
  } catch (error) {
    console.error("Error fetching hillStation packages:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
};