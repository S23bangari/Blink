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
                error: error.message
            },
            {
                status: 500
            }
        )
    }
}

export async function POST(req) {
    try {
        await connectDb();

        const data = await req.json();

        // Validate required fields
        if (!data.name || !data.email || !data.phone || !data.message) {
            console.log("Validation failed:", { name: data.name, email: data.email, phone: data.phone, message: data.message });
            return NextResponse.json(
                { message: "Name, email, phone, and message are required" },
                { status: 400 }
            );
        }

        // Check for duplicate query from same email within last 24 hours
        const existingQuery = await Query.findOne({
            email: data.email,
            createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
        });

        if (existingQuery) {
            return NextResponse.json(
                { message: "You have already submitted a query. Please wait before submitting another one." },
                { status: 409 }
            );
        }

        const newQuery = new Query(data);
        console.log("Query object before save:", newQuery);
        const saved = await newQuery.save();
        console.log("Query saved successfully:", saved);

        return NextResponse.json(
            { message: "Query submitted successfully", data: saved },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error creating query:", error);

        // Handle validation errors
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors)
                .map((err) => err.message)
                .join(", ");
            return NextResponse.json(
                { message: "Validation failed", errors: messages },
                { status: 400 }
            );
        }

        return NextResponse.json(
            {
                message: "Internal server error",
                error: error.message
            },
            {
                status: 500
            }
        );
    }
}

export async function DELETE(req) {
    try {
        await connectDb();
        const data = await req.json();

        if (!data.id) {
            return NextResponse.json(
                { message: "Query ID is required" },
                { status: 400 }
            );
        }
        const deletedQuery = await Query.findByIdAndDelete(data.id);

        if (!deletedQuery) {
            return NextResponse.json(
                { message: "Query not found" },
                { status: 404 }
            );
        }
        return NextResponse.json(
            { message: "Query deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error deleting query:", error);
        return NextResponse.json(
            {
                message: "Internal server error",
                error: error.message
            },
            {
                status: 500
            }
        );
    }
}