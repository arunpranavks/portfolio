import { calendarNames, wishFor, type Wish } from "@/components/festivals";
import { quotes } from "@/components/quotes";

// Google's public calendar of Indian holidays, so moving festivals need no yearly code change.
// The server fetches it once a day. Visitors' browsers never contact Google.
const FEED =
  process.env.FESTIVAL_FEED ??
  "https://calendar.google.com/calendar/ical/en.indian%23holiday%40group.v.calendar.google.com/public/basic.ics";

export const indiaDate = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/** The holiday on this date (YYYY-MM-DD), or null. Never throws: the calendar is a nice extra. */
export async function calendarKey(date: string) {
  try {
    const res = await fetch(FEED, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(9000) });
    if (!res.ok) throw new Error(`calendar returned ${res.status}`);
    const names = (await res.text())
      .replace(/\r?\n[ \t]/g, "")
      .split("BEGIN:VEVENT")
      .filter((event) => event.includes(`DTSTART;VALUE=DATE:${date.replaceAll("-", "")}`))
      .map((event) => event.match(/SUMMARY:(.*)/)?.[1].trim() ?? "");
    return calendarNames.find(([pattern]) => names.some((name) => pattern.test(name)))?.[1] ?? null;
  } catch (error) {
    console.error("Festival calendar:", error);
    return null;
  }
}

/** Same wish and quote as the popup on the site. Ordinary days have a quote only. */
export async function noteFor(date: string): Promise<{ wish?: Wish; quote: Wish }> {
  return {
    wish: wishFor(date, await calendarKey(date)),
    quote: quotes[(Date.parse(`${date}T00:00:00Z`) / 86_400_000) % quotes.length],
  };
}
