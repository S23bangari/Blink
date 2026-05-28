import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Query from "@/models/Query";

export async function GET(req) {
  try {
    await connectDb();

    const queries = await Query.find().sort({ createdAt: -1 });

    return NextResponse.json(queries, { status: 200 });
  } catch (error) {
    console.error("Error fetching queries:", error);
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
