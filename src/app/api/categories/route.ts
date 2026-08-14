import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Category from "@/models/Category";
import { authenticateAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();
    const cats = await Category.find({}).sort({ sortOrder: 1 });
    return NextResponse.json(cats);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const user = authenticateAdmin(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  try {
    await dbConnect();
    const body = await request.json();
    const slug = body.slug || body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const category = await Category.create({ ...body, slug });
    return NextResponse.json(category);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
