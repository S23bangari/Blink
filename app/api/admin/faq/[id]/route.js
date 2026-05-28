import { NextResponse } from "next/server";
import connectDb from "@/lib/connectDb";
import Faq from "@/models/Faq";

// PUT - Update FAQ
export async function PUT(req, { params }) {
  await connectDb();

  const { id } = await params;
  const { question, answer } = await req.json();

  const updated = await Faq.findByIdAndUpdate(
    id,
    { question, answer },
    { new: true }
  );

  return NextResponse.json({ success: true, faq: updated });
}

// DELETE - Remove FAQ
export async function DELETE(req, { params }) {
  await connectDb();

  const { id } = await params;

  await Faq.findByIdAndDelete(id);

  return NextResponse.json({ success: true });
}
