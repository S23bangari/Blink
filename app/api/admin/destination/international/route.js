import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Destination from "@/models/Destination";

export async function GET() {
    try {
        await connectDb();
        const destinations = await Destination.find({ category: "international" });
        return NextResponse.json(destinations, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching international destinations:", error);
        return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
    }
}