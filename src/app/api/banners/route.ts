import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Banner from "@/models/Banner";
import { authenticateAdmin } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const position = searchParams.get("position");
    
    const query: { position?: "hero" | "sidebar" } = {};
    if (position === "hero" || position === "sidebar") {
      query.position = position;
    }
    const banners = await Banner.find(query).sort({ sortOrder: 1 });
    return NextResponse.json(banners);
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
    const banner = await Banner.create(body);
    return NextResponse.json(banner);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
