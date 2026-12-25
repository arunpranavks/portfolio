import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/arena";
import { mailReady, sendDaily, sender } from "@/lib/mail";
import { MAX_SUBSCRIBERS, lastDay, listSubscribers } from "@/lib/subscribers";
import { indiaDate } from "@/lib/today";

export const dynamic = "force-dynamic";
export const maxDuration = 30;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function GET() {
  if (!(await isAdmin())) return fail("Your sign-in ended. Sign in again.", 401);
  const [people, last] = await Promise.all([listSubscribers(), lastDay()]).catch(() => [null, null]);
  return NextResponse.json(
    { people, last, max: MAX_SUBSCRIBERS, ready: mailReady(), schedule: !!process.env.CRON_SECRET },
    { headers: { "Cache-Control": "private, no-store" } }, // Real addresses
  );
}

/** Sends today's email to the site owner only */
export async function POST() {
  if (!(await isAdmin())) return fail("Your sign-in ended. Sign in again.", 401);
  if (!mailReady()) return fail("Set GMAIL_USER and GMAIL_APP_PASSWORD first.", 503);
  const { sent } = await sendDaily([{ email: sender(), name: "" }], indiaDate());
  return sent ? NextResponse.json({ ok: true }) : fail("Gmail refused the email. Check the address and the app password.", 502);
}
