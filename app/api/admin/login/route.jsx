import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Admin from "@/models/Admin";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const { name, password } = await request.json();
    if (!name || !password) {
      return NextResponse.json(
        { error: "Name and password are required" },
        { status: 400 }
      );
    }
    await connectDb();

    // Find admin by name
    const admin = await Admin.findOne({ name });
    if (!admin) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Use the schema's comparePassword method
    const isMatch = await admin.comparePassword(password);
    
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: admin._id,
        name: admin.name,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );
    
    // Create response with token in cookie
    const response = NextResponse.json({ token }, { status: 200 });
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 3600, // 1 hour
    });
    return response;

  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
