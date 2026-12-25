"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./Arena.module.scss";

type Person = { email: string; name: string; since: string };
type Status = { people: Person[] | null; last: string | null; max: number; ready: boolean; schedule: boolean };

const day = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export default function DailyEmail() {
  const [status, setStatus] = useState<Status | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () => fetch("/api/arena/subscribers", { cache: "no-store" }).then((res) => (res.ok ? res.json() : null)).then((data) => data && setStatus(data)).catch(() => {}),
    [],
  );

  // Coming back from the inbox shows the new list without a reload
  useEffect(() => {
    load();
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, [load]);

  async function refresh() {
    setMessage("");
    await load();
    setMessage("The list is up to date.");
  }

  async function test() {
    setBusy(true);
    setMessage("");
    const res = await fetch("/api/arena/subscribers", { method: "POST" }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    setMessage(res?.ok ? "Sent. Check your Gmail inbox." : data?.error ?? "Could not send. Try again.");
    setBusy(false);
  }

  return (
    <section className={`${styles.card} vivid-panel`}>
      <h2>Daily email</h2>
      {status && (
        <p className={styles.hint}>
          {status.people ? `${status.people.length} of ${status.max} subscribers.` : "Subscribers could not be read."}
          {status.people && (status.last ? ` Last daily email: ${day(status.last)}.` : " No daily email has gone out yet.")}
          {!status.ready && " Gmail is not set up: add GMAIL_USER and GMAIL_APP_PASSWORD."}
          {!status.schedule && " The daily send is off: add CRON_SECRET."}
        </p>
      )}
      {!!status?.people?.length && (
        <ul className={styles.people}>
          {status.people.map(({ email, name, since }) => (
            <li key={email}><strong>{name || "No name"}</strong><span>{email}</span><small>Since {day(since)}</small></li>
          ))}
        </ul>
      )}
      <button onClick={refresh} type="button">Refresh the list</button>
      <button onClick={test} disabled={busy || !status?.ready}>{busy ? "Sending…" : "Send today’s email to me"}</button>
      <p role="status" className={styles.status}>{message}</p>
    </section>
  );
}
