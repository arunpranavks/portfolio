"use client";

import { usePathname } from "next/navigation";
import { FormEvent, useState } from "react";
import { FiMail } from "react-icons/fi";
import { Arrows } from "./Arrows";
import styles from "./Subscribe.module.scss";

export function Subscribe() {
  const pathname = usePathname();
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "error" | "done">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("busy");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      setState(res.ok ? "done" : "error");
      setMessage(data.message);
      if (res.ok) form.reset();
    } catch {
      setState("error");
      setMessage("No connection. Please try again.");
    }
  }

  // No sign-up form right below "You are subscribed"
  if (pathname?.startsWith("/subscribe/")) return null;

  return (
    <section className={styles.box} aria-labelledby="subscribe-title">
      <Arrows />
      <span className={styles.icon} aria-hidden="true"><FiMail /></span>
      <div>
        <h2 id="subscribe-title">A daily note in your inbox</h2>
        <p>A short wish or quote each morning. Unsubscribe any time.</p>
      </div>
      <form onSubmit={submit}>
        <input className={styles.name} type="text" name="name" placeholder="Your name" aria-label="Your name" autoComplete="given-name" maxLength={40} required />
        <input type="email" name="email" placeholder="you@example.com" aria-label="Email address" aria-describedby="subscribe-message"
          aria-invalid={state === "error"} autoComplete="email" maxLength={254} required />
        {/* Hidden from people. Bots fill it in and are ignored */}
        <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Subscribe"}</button>
      </form>
      <p id="subscribe-message" role="status" className={styles.message}>{message}</p>
    </section>
  );
}
