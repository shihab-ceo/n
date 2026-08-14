import { NextResponse } from "next/server";

export async function GET() {
  // Simple health check that doesn't require database
  return NextResponse.json({ 
    status: "ok", 
    timestamp: new Date().toISOString(),
    message: "TechMart API is running"
  });
}
