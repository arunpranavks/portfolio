import { NextResponse } from "next/server";
import { addSubscriber, readToken, removeSubscriber } from "@/lib/subscribers";

/** POST only: email programs open links by themselves, and that must not confirm or unsubscribe anyone */
export async function POST(request: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if (action !== "confirm" && action !== "leave") return NextResponse.json({ message: "Not found" }, { status: 404 });
  const reply = (message: string, status = 200) => NextResponse.json({ message }, { status });

  try {
    const person = readToken(new URL(request.url).searchParams.get("t"), action);
    if (!person) return reply(action === "confirm" ? "This link has expired. Please subscribe again." : "This link is not valid.", 400);
    if (action === "leave") {
      await removeSubscriber(person.email);
      return reply("You are unsubscribed. You will not get any more daily notes.");
    }
    if ((await addSubscriber(person)) === "full") return reply("The list is full right now. Please try again later.", 503);
    return reply("You are subscribed. Your first daily note arrives in the morning, India time.");
  } catch (error) {
    console.error("Subscription:", (error as Error).name);
    return reply("Something went wrong. Please try again.", 502);
  }
}
