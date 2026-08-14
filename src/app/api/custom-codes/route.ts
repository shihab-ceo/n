import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import CustomCode from "@/models/CustomCode";
import { authenticateAdmin } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const position = searchParams.get("position");
    const activeOnly = searchParams.get("active") === "true";

    const query: { position?: "head" | "body"; active?: boolean } = {};
    if (position === "head" || position === "body") {
      query.position = position;
    }
    if (activeOnly) {
      query.active = true;
    }
    
    const codes = await CustomCode.find(query).sort({ createdAt: 1 });
    return NextResponse.json(codes);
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
    const code = await CustomCode.create(body);
    return NextResponse.json(code);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
