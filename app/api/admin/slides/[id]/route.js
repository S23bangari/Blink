import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import HeroSlide from "@/models/HeroSlide";

export async function PUT(req, { params }) {
    const data  = await req.json();
    const { id } = await params;
    try {
        await connectDb();
        const updatedSlide = await HeroSlide.findByIdAndUpdate(id, data, {new: true});
        return NextResponse.json(updatedSlide, {status:200});
    } catch (error) {
        console.error("Error updating slide:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
};

export async function DELETE(req, { params }) {
    const { id } = await params;
    try {
        await connectDb();
        await HeroSlide.findByIdAndDelete(id);
        return NextResponse.json({message: "Slide deleted successfully"}, {status:200});
    } catch (error) {
        console.error("Error deleting slide:", error);
        return NextResponse.json(
            { message: "Internal server error", error: error.message },
            { status: 500 }
        );
    }
};