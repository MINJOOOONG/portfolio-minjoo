import { NextRequest, NextResponse } from "next/server";
import { reportBoardFull } from "@/lib/guestbook";
import { rateLimit } from "@/lib/rate-limit";
import { RequestError } from "@/lib/request-validation";

export async function POST(request: NextRequest) {
  try {
    const limited = await rateLimit(request, { scope: "guestbook-full-click", limit: 5, windowMs: 86_400_000 });
    if (limited) return limited;
    await reportBoardFull();
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof RequestError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("[guestbook] Could not send the full-board alert");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
