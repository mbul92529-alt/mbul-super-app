import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return NextResponse.json({ status: "ok", app: "MBUL SUPER APP", database: "connected" });
  } catch {
    return NextResponse.json(
      { status: "degraded", app: "MBUL SUPER APP", database: "not_configured", message: "Set MONGODB_URI and MONGODB_DB in .env.local" },
      { status: 503 }
    );
  }
}
