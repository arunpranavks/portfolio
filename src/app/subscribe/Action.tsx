"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "@/components/Subscribe.module.scss";

/** One button, because email programs open links by themselves and that must not count as a click */
export default function Action({ action, token, title, text, button }: { action: "confirm" | "leave"; token: string; title: string; text: string; button: string }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function go() {
    setBusy(true);
    setMessage("");
    const res = await fetch(`/api/subscribe/${action}?t=${encodeURIComponent(token)}`, { method: "POST" }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    setDone(!!res?.ok);
    setMessage(data?.message ?? "No connection. Please try again.");
    setBusy(false);
  }

  return (
    <div className={`${styles.action} vivid-panel`}>
      <h1>{title}</h1>
      {!done && <p>{text}</p>}
      <p role="status" className={styles.result}>{message}</p>
      {done ? <Link href="/">Go to the home page</Link> : <button onClick={go} disabled={busy}>{busy ? "Please wait…" : button}</button>}
    </div>
  );
}
