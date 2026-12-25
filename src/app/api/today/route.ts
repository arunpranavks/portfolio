import { NextResponse } from "next/server";
import { calendarKey } from "@/lib/today";

/** GET /api/today?date=2028-10-17 returns { key: "diwali" }, or { key: null } on an ordinary day. */
export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Use ?date=YYYY-MM-DD" }, { status: 400 });
  }
  const key = await calendarKey(date);
  // A null can also mean the calendar was unavailable, so it is kept for a shorter time
  return NextResponse.json({ key }, { headers: { "Cache-Control": `public, s-maxage=${key ? 86400 : 3600}` } });
}
