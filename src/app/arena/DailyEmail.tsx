"use client";

import { useEffect, useState } from "react";
import styles from "./Arena.module.scss";

type Status = { count: number | null; max: number; ready: boolean; schedule: boolean };

export default function DailyEmail() {
  const [status, setStatus] = useState<Status | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/arena/subscribers").then((res) => (res.ok ? res.json() : null)).then(setStatus).catch(() => {});
  }, []);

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
          {status.count === null ? "Subscribers could not be read." : `${status.count} of ${status.max} subscribers.`}
          {!status.ready && " Gmail is not set up: add GMAIL_USER and GMAIL_APP_PASSWORD."}
          {!status.schedule && " The daily send is off: add CRON_SECRET."}
        </p>
      )}
      <button onClick={test} disabled={busy || !status?.ready}>{busy ? "Sending…" : "Send today’s email to me"}</button>
      <p role="status" className={styles.status}>{message}</p>
    </section>
  );
}
