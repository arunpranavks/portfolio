# Run after add_days.py, from the portfolio folder: python3 auto_festivals.py
import re, sys
from pathlib import Path

ROUTE = r'''import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Google's public Indian holiday calendar: festival dates for each year without code changes
const FEED = process.env.FESTIVAL_FEED ??
  "https://calendar.google.com/calendar/ical/en.indian%23holiday%40group.v.calendar.google.com/public/basic.ics";

const rules: [RegExp, string, string, string, string][] = [
  [/diwali|deepavali/i, "Happy Diwali", "May your days be bright and safe.", "#2A1045", "lamp"],
  [/^(thai )?pongal/i, "Happy Pongal", "May your home overflow with joy and plenty.", "#5A2E0E", "pot"],
  [/^holi\b/i, "Happy Holi", "May your year be full of colour.", "#6A1B5E", "spark"],
  [/eid.?ul.?fit|ramzan id/i, "Eid Mubarak", "Wishing you peace and happiness.", "#0C3B3B", "moon"],
  [/adha|bakr/i, "Eid al-Adha Mubarak", "Wishing you and your family peace.", "#0C3B3B", "moon"],
  [/ganesh|vinayaka? chaturthi/i, "Happy Vinayagar Chaturthi", "Wishing you wisdom and new beginnings.", "#4A1D1D", "lamp"],
  [/janmashtami/i, "Happy Janmashtami", "Wishing you joy and devotion.", "#14306A", "lamp"],
  [/dussehra/i, "Happy Dussehra", "May good win over evil.", "#4A1D1D", "lamp"],
  [/shivaratri|shivratri/i, "Happy Maha Shivaratri", "Wishing you peace and strength.", "#1F2147", "moon"],
  [/rama? navami/i, "Happy Ram Navami", "Wishing you peace and prosperity.", "#5A2E0E", "lamp"],
  [/onam/i, "Happy Onam", "Wishing you abundance and togetherness.", "#0B3D2E", "lamp"],
  [/raksha bandhan/i, "Happy Raksha Bandhan", "Celebrating the bond of care.", "#4A1D45", "spark"],
  [/guru nanak/i, "Happy Guru Nanak Jayanti", "Wishing you peace and kindness.", "#3D2A08", "lamp"],
  [/buddha|vesak/i, "Happy Buddha Purnima", "Wishing you calm and clarity.", "#3D2A08", "moon"],
  [/mahavir/i, "Happy Mahavir Jayanti", "Wishing you peace and compassion.", "#4A2A08", "lamp"],
  [/^easter (day|sunday)/i, "Happy Easter", "Wishing you hope and new beginnings.", "#3B1F4A", "spark"],
  [/good friday/i, "Good Friday", "Wishing you a peaceful day of reflection.", "#22262E", "spark"],
];

export async function GET(request: Request) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  // ?date=2028-10-17 lets you check any day
  const date = (new URL(request.url).searchParams.get("date") ?? today).replaceAll("-", "");
  try {
    const res = await fetch(FEED, { next: { revalidate: 86400 } });
    if (!res.ok) throw new Error("feed unavailable");
    const events = (await res.text()).replace(/\r?\n[ \t]/g, "").split("BEGIN:VEVENT");
    for (const event of events) {
      if (!event.includes(`DTSTART;VALUE=DATE:${date}`)) continue;
      const name = event.match(/SUMMARY:(.*)/)?.[1].trim() ?? "";
      const rule = rules.find(([pattern]) => pattern.test(name));
      if (rule) return NextResponse.json(rule.slice(1));
    }
  } catch (error) {
    console.error("Festival feed:", error);
  }
  return NextResponse.json(null);
}
'''

LOGIC = '''const show = (found: string) => {
      if (!Object.hasOwn(wishes, found)) return;
      try {
        if (!preview && localStorage.getItem("festival") === today) return;
        localStorage.setItem("festival", today);
      } catch {}
      setKey(found as Key);
    };
    const local = preview ?? moving[today] ?? fixed[today.slice(5)];
    if (local) show(local);
    else fetch("/api/today")
      .then((r) => (r.ok ? r.json() : null))
      .then((wish) => { if (wish) { wishes.feed = wish; show("feed"); } })
      .catch(() => {});'''

path = Path("src/components/Festival.tsx")
src = path.read_bytes().decode()
if "const wishes: Record<string, Wish>" not in src:
    sys.exit("Nothing changed: run add_days.py first.")
out, n = re.subn(r"const found = preview.*?setKey\(found as Key\);", lambda m: LOGIC, src, count=1, flags=re.S)
if not n:
    sys.exit("Nothing changed: already updated, or Festival.tsx was edited.")
route = Path("src/app/api/today/route.ts")
route.parent.mkdir(parents=True, exist_ok=True)
route.write_text(ROUTE)
path.write_bytes(out.encode())
print("Done. Now run: npm run build")
