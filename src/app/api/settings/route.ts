import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { getAllSettings, setSetting } from "@/models/SiteSettings";
import { authenticateAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();
    const settings = await getAllSettings();
    return NextResponse.json(settings);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const user = authenticateAdmin(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  try {
    await dbConnect();
    const body = await request.json();
    for (const [key, value] of Object.entries(body)) {
      await setSetting(key, String(value));
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
