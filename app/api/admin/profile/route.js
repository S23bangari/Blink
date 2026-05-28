import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Admin from "@/models/Admin";
import jwt from "jsonwebtoken";

export async function GET(req) {
  try {
    const token = req.headers.get("Authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json(
        { error: "No token provided" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    await connectDb();

    const admin = await Admin.findById(decoded.id).select("-password");

    if (!admin) {
      return NextResponse.json(
        { error: "Admin not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(admin, { status: 200 });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json(
      { error: "Unauthorized or invalid token" },
      { status: 401 }
    );
  }
}

export async function PUT(req) {
  try {
    const token = req.headers.get("Authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json(
        { error: "No token provided" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const body = await req.json();
    const { name, currentPassword, newPassword } = body;

    await connectDb();

    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      return NextResponse.json(
        { error: "Admin not found" },
        { status: 404 }
      );
    }

    // If changing password, verify current password
    if (newPassword) {
      if (!currentPassword) {
        return NextResponse.json(
          { error: "Current password is required to change password" },
          { status: 400 }
        );
      }

      const isPasswordValid = await admin.comparePassword(currentPassword);

      if (!isPasswordValid) {
        return NextResponse.json(
          { error: "Current password is incorrect" },
          { status: 400 }
        );
      }

      admin.password = newPassword;
    }

    // Update name if provided
    if (name) {
      admin.name = name;
    }

    await admin.save();

    // Generate new token if password changed
    let newToken = null;
    if (newPassword) {
      newToken = jwt.sign(
        { id: admin._id, name: admin.name },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
    }

    return NextResponse.json(
      {
        message: "Profile updated successfully",
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
        },
        newToken: newToken,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating profile:", error);
    if (error.name === "JsonWebTokenError") {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      );
    }
    return NextResponse.json(
      { error: error.message || "Error updating profile" },
      { status: 500 }
    );
  }
}
