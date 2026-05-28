import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Query from "@/models/Query";

// GET a single query by ID
export async function GET(req, { params }) {
    try {
        await connectDb();

        const { id } = params;
        const query = await Query.findById(id);

        if (!query) {
            return NextResponse.json(
                { message: "Query not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(query, { status: 200 });
    } catch (error) {
        console.error("Error fetching query:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}

// UPDATE query status
export async function PUT(req, { params }) {
    try {
        await connectDb();

        const { id } = params;
        const data = await req.json();

        // Only allow updating status field
        const allowedFields = ["status"];
        const updateData = {};
        allowedFields.forEach((field) => {
            if (data[field]) updateData[field] = data[field];
        });

        const updatedQuery = await Query.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedQuery) {
            return NextResponse.json(
                { message: "Query not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: "Query updated successfully", data: updatedQuery },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error updating query:", error);
        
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
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}

// DELETE a query
export async function DELETE(req, { params }) {
    try {
        await connectDb();

        const { id } = params;
        const deletedQuery = await Query.findByIdAndDelete(id);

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
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
}
