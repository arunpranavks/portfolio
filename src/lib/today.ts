import { calendarNames, wishesFor, type Key, type Wish } from "@/components/festivals";
import { quotes } from "@/components/quotes";

// Google's public calendar of Indian holidays, so moving festivals need no yearly code change.
// The server fetches it once a day. Visitors' browsers never contact Google.
const FEED =
  process.env.FESTIVAL_FEED ??
  "https://calendar.google.com/calendar/ical/en.indian%23holiday%40group.v.calendar.google.com/public/basic.ics";

export const indiaDate = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/** The holidays on this date (YYYY-MM-DD). Never throws: the calendar is a nice extra. */
export async function calendarKeys(date: string): Promise<Key[]> {
  try {
    const res = await fetch(FEED, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(9000) });
    if (!res.ok) throw new Error(`calendar returned ${res.status}`);
    const names = (await res.text())
      .replace(/\r?\n[ \t]/g, "")
      .split("BEGIN:VEVENT")
      .filter((event) => event.includes(`DTSTART;VALUE=DATE:${date.replaceAll("-", "")}`))
      .map((event) => event.match(/SUMMARY:(.*)/)?.[1].trim() ?? "");
    return calendarNames.filter(([pattern]) => names.some((name) => pattern.test(name))).map(([, key]) => key);
  } catch (error) {
    console.error("Festival calendar:", error);
    return [];
  }
}

/** Same wishes and quote as the popup on the site. Ordinary days have a quote only. */
export async function noteFor(date: string): Promise<{ list: Wish[]; quote: Wish }> {
  return {
    list: wishesFor(date, await calendarKeys(date)),
    quote: quotes[(Date.parse(`${date}T00:00:00Z`) / 86_400_000) % quotes.length],
  };
}
