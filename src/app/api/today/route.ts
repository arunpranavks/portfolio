import { NextResponse } from "next/server";
import { calendarNames } from "@/components/festivals";

// Google's public calendar of Indian holidays, so moving festivals need no yearly code change.
// The server fetches it once a day. Visitors' browsers never contact Google.
const FEED =
  process.env.FESTIVAL_FEED ??
  "https://calendar.google.com/calendar/ical/en.indian%23holiday%40group.v.calendar.google.com/public/basic.ics";

/** GET /api/today?date=2028-10-17 returns { key: "diwali" }, or { key: null } on an ordinary day. */
export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Use ?date=YYYY-MM-DD" }, { status: 400 });
  }

  try {
    const res = await fetch(FEED, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`calendar returned ${res.status}`);
    const names = (await res.text())
      .replace(/\r?\n[ \t]/g, "")
      .split("BEGIN:VEVENT")
      .filter((event) => event.includes(`DTSTART;VALUE=DATE:${date.replaceAll("-", "")}`))
      .map((event) => event.match(/SUMMARY:(.*)/)?.[1].trim() ?? "");
    const key = calendarNames.find(([pattern]) => names.some((name) => pattern.test(name)))?.[1] ?? null;
    return NextResponse.json({ key }, { headers: { "Cache-Control": "public, s-maxage=86400" } });
  } catch (error) {
    // The popup is optional, so an unavailable calendar must never break the page
    console.error("Festival calendar:", error);
    return NextResponse.json({ key: null });
  }
}
