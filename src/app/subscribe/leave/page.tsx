import type { Metadata } from "next";
import Action from "../Action";

export const metadata: Metadata = {
  title: "Unsubscribe | ARUNPRANAV KS",
  description: "Unsubscribe for the daily note.",
  alternates: { canonical: "/subscribe/leave" },
  robots: { index: false, follow: false },
  referrer: "no-referrer", // The address holds a private link
};

export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string | string[] }> }) {
  const { t } = await searchParams;
  return <Action action="leave" doneTitle="You are unsubscribed" token={typeof t === "string" ? t : ""} title="Unsubscribe" text="You will stop getting the daily note. You can subscribe again whenever you like." button="Unsubscribe" />;
}
