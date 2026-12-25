import { createHash, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { mailReady, sendDaily } from "@/lib/mail";
import { MAX_SUBSCRIBERS, listSubscribers, startDay } from "@/lib/subscribers";
import { indiaDate } from "@/lib/today";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const hash = (text: string) => createHash("sha256").update(text).digest();

/** Called once a day by Vercel (see vercel.json), which sends CRON_SECRET to prove who it is */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const given = request.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(hash(given), hash(`Bearer ${secret}`))) {
    return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  }
  if (!mailReady()) return NextResponse.json({ error: "Gmail is not set up" }, { status: 503 });

  const date = indiaDate();
  const emails = (await listSubscribers()).slice(0, MAX_SUBSCRIBERS);
  if (!emails.length) return NextResponse.json({ date, sent: 0 });
  if (!(await startDay(date))) return NextResponse.json({ date, skipped: "already sent" });
  const result = await sendDaily(emails, date);
  return NextResponse.json({ date, ...result }, { status: result.sent ? 200 : 502 });
}
