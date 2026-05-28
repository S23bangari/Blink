import connectDb from "@/lib/connectDb";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        const dbConnected =  await connectDb();
        if(!dbConnected){
            return NextResponse.json({ error: "Database connection failed" }, { status: 500 });
        }

        return NextResponse.json({ message: "Database operations successful" });
    } catch (error) {
        console.error("Error in GET /api/test-db:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}