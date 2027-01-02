import { NextRequest, NextResponse } from "next/server";
import { countViewers } from "@/lib/viewers";

export async function POST(request: NextRequest) {
  try {
    return NextResponse.json({ count: await countViewers(request) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("[viewers] Could not count viewers");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
