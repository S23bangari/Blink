import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Destination from "@/models/Destination";

export async function GET(){
    try {
        await connectDb();
        const domesticDestinations = await Destination.find({ category: "domestic" });
        return NextResponse.json(domesticDestinations, { status: 200 });
    } catch (error) {
        console.error("Error fetching domestic destinations:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}