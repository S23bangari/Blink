import mongoose from "mongoose";
import Admin from "@/models/Admin";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { name, password } = await request.json();

    if (!name || !password) {
      return new Response(
        JSON.stringify({ error: "Name and password are required" }),
        { status: 400 }
      );
    }
    await mongoose.connect(process.env.MONGODB_URI);

    // Check if admin with the same name already exists
    const existingAdmin = await Admin.findOne({ name });
    if (existingAdmin) {
      return new Response(
        JSON.stringify({ error: "Admin with this name already exists" }),
        { status: 409 }
      );
    }
    const newAdmin = new Admin({ name, password });
    await newAdmin.save();
    return new Response(
      JSON.stringify({ message: "Admin created successfully" }),
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating admin:", error);
    return new Response(
      JSON.stringify({
        message: "Internal server error",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}
