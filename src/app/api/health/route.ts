import { NextResponse } from "next/server";

const startTime = Date.now();

export async function GET() {
  try {
    const { connectDB } = await import("@/lib/db");
    await connectDB();

    return NextResponse.json(
      {
        status: "healthy",
        uptime: Math.floor((Date.now() - startTime) / 1000),
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV ?? "development",
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "degraded",
        uptime: Math.floor((Date.now() - startTime) / 1000),
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : "Database connection failed",
      },
      { status: 503 }
    );
  }
}
