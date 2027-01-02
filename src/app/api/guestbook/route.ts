import { NextRequest, NextResponse } from "next/server";
import { addGuestbookEntry, canAlert, listGuestbookEntries, parseGuestbookEntry } from "@/lib/guestbook";
import { rateLimit } from "@/lib/rate-limit";
import { readJson, RequestError } from "@/lib/request-validation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ entries: await listGuestbookEntries(), canAlert: canAlert() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("[guestbook] Could not read entries");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const input = parseGuestbookEntry(await readJson(request, 40_000));
    for (const policy of [
      { scope: "guestbook-10min", limit: 3, windowMs: 600_000 },
      { scope: "guestbook-day", limit: 10, windowMs: 86_400_000 },
    ]) {
      const limited = await rateLimit(request, policy);
      if (limited) return limited;
    }
    return NextResponse.json({ entry: await addGuestbookEntry(input) }, { status: 201 });
  } catch (error) {
    if (error instanceof RequestError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("[guestbook] Could not save an entry");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
