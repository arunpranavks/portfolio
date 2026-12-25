import type { Metadata } from "next";
import Action from "../Action";

export const metadata: Metadata = {
  title: "Confirm your subscription | ARUNPRANAV KS",
  description: "Confirm your subscription for the daily note.",
  alternates: { canonical: "/subscribe/confirm" },
  robots: { index: false, follow: false },
  referrer: "no-referrer", // The address holds a private link
};

export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string | string[] }> }) {
  const { t } = await searchParams;
  return <Action action="confirm" token={typeof t === "string" ? t : ""} auto title="Confirming your subscription" doneTitle="You are subscribed" text="You will get one short email each morning with a wish or a quote. You can unsubscribe any time." button="Confirm subscription" />;
}
