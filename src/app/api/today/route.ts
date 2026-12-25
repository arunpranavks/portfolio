import { NextResponse } from "next/server";
import { calendarKeys } from "@/lib/today";

/** GET /api/today?date=2028-10-17 returns { keys: ["diwali"] }, or { keys: [] } on an ordinary day. */
export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Use ?date=YYYY-MM-DD" }, { status: 400 });
  }
  const keys = await calendarKeys(date);
  // An empty list can also mean the calendar was unavailable, so it is kept for a shorter time
  return NextResponse.json({ keys }, { headers: { "Cache-Control": `public, s-maxage=${keys.length ? 86400 : 3600}` } });
}
