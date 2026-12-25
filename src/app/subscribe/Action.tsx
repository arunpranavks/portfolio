"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiAlertCircle, FiCheck, FiMail } from "react-icons/fi";
import { Arrows } from "@/components/Arrows";
import styles from "@/components/Subscribe.module.scss";

type Props = {
  action: "confirm" | "leave";
  token: string;
  title: string;
  doneTitle: string;
  text: string;
  button: string;
  /** Do it as soon as the page opens. It runs in the browser, so programs that only fetch the link change nothing */
  auto?: boolean;
};

export default function Action({ action, token, title, doneTitle, text, button, auto = false }: Props) {
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "invalid">(auto ? "busy" : "idle");
  const started = useRef(false);

  const go = useCallback(async () => {
    setState("busy");
    setMessage("");
    const res = await fetch(`/api/subscribe/${action}?t=${encodeURIComponent(token)}`, { method: "POST" }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    setState(res?.ok ? "done" : res?.status === 400 ? "invalid" : "idle");
    setMessage(data?.message ?? "No connection. Please try again.");
  }, [action, token]);

  useEffect(() => {
    if (!auto || started.current) return;
    started.current = true;
    go();
  }, [auto, go]);

  const over = state === "done" || state === "invalid";
  const Icon = state === "done" ? FiCheck : state === "invalid" ? FiAlertCircle : FiMail;
  return (
    <div className={`${styles.action} vivid-panel`}>
      <div className={styles.band}><Arrows /></div>
      <span className={styles.badge} aria-hidden="true"><Icon /></span>
      <h1>{state === "done" ? doneTitle : title}</h1>
      {!over && <p>{text}</p>}
      <p role="status" className={styles.result}>{message}</p>
      {over ? <div className={styles.links}><Link href="/" className="to-white">Go to the home page</Link><Link href="/blog" className={`${styles.second} to-color`}>Read the blog</Link></div> : <button className="to-white" onClick={go} disabled={state === "busy"}>{state === "busy" ? "Please wait…" : button}</button>}
    </div>
  );
}
