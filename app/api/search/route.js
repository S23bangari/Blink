import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Packages from "@/models/Packages"; 
export async function GET(request) {
    try {
        await connectDb();
        const { searchParams } = new URL(request.url);
        const search = searchParams.get("q") || "";
        
        const packages = await Packages.find({
            $or: [
                { name: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ]
        });
        
        return NextResponse.json(packages, { status: 200 });
    } catch (error) {
        console.error("Fetch packages error:", error);
        return NextResponse.json(
            { error: "Failed to fetch packages" },
            { status: 500 }
        );
    }
}