import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages";

export async function GET() {
    try {
        await connectDb();
        const romanticPackages = await Packages.find({ packageType: { $in: ["romantic"] } }).populate("destination");
        return NextResponse.json(romanticPackages, { status: 200 });
    } catch (error) {
        console.error("Error fetching romantic packages:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
};