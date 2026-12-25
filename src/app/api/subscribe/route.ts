import { NextResponse } from "next/server";
import { mailReady, sendConfirmation } from "@/lib/mail";
import { cleanEmail, cleanName, reserveConfirmation } from "@/lib/subscribers";
import { indiaDate } from "@/lib/today";

export const maxDuration = 30;

const reply = (message: string, status = 200) => NextResponse.json({ message }, { status });
// Same answer for new and existing addresses, so the form does not reveal who is subscribed
const DONE = "Please check your inbox and confirm. Look in Spam too. If you have already confirmed, you are all set.";

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return reply("Please use the form on the site.", 403);
  const body = await request.json().catch(() => ({}));
  if (body?.website) return reply(DONE); // Hidden field: only bots fill it in
  const email = cleanEmail(body?.email);
  if (!email) return reply("Please enter a valid email address.", 400);
  if (!mailReady()) return reply("Subscriptions are not open yet. Please try again later.", 503);

  try {
    const place = await reserveConfirmation(email, indiaDate());
    if (place.state === "full") return reply("No more sign-ups are possible today. Please try again tomorrow.", 503);
    if (place.state === "send") {
      try {
        await sendConfirmation({ email, name: cleanName(body.name) });
      } catch (error) {
        await place.cancel();
        throw error;
      }
    }
    return reply(DONE);
  } catch (error) {
    console.error("Subscribe:", (error as { code?: string }).code ?? (error as Error).name);
    return reply("The email could not be sent. Please try again later.", 502);
  }
}
