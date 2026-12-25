"use client";

import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { headerTitles, longDate } from "@/lib/mail-header";
import { Arrows } from "./Arrows";
import { isKey, kindOf, wishes, wishesFor, type Wish } from "./festivals";
import { pictureFor } from "./pictures";
import styles from "./Festival.module.scss";

/** Ordinary days have a quote only */
type Note = { date: string; list: Wish[]; quote: Wish };

export function Festival() {
  const ref = useRef<HTMLDialogElement>(null);
  const [note, setNote] = useState<Note | null>(null);

  useEffect(() => {
    if (/^\/(arena|subscribe)/.test(location.pathname)) return; // Not over the admin panel or a confirmation
    let cancelled = false;
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
    // Preview with ?festival=kalam, ?festival=quote, ?festival=d09-15 or ?festival=d2028-10-17
    const preview = new URLSearchParams(location.search).get("festival");
    const previewDate = preview?.match(/^d(\d{4}-)?(\d{2}-\d{2})$/);

    // A different line each day, in turn
    const quoteFor = async (date: string): Promise<Wish> => {
      const { quotes } = await import("./quotes");
      return quotes[(Date.parse(`${date}T00:00:00Z`) / 86_400_000) % quotes.length];
    };

    const wishesOn = async (date: string) => {
      const { keys }: { keys?: unknown } = await fetch(`/api/today?date=${date}`)
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({}));
      return wishesFor(date, Array.isArray(keys) ? keys : []);
    };

    const noteFor = async (date: string, list: Wish[] = []): Promise<Note> => ({ date, list, quote: await quoteFor(date) });

    const run = async () => {
      if (preview === "quote") return noteFor(today);
      if (preview && !previewDate) return isKey(preview) ? noteFor(today, [wishes[preview]]) : undefined;
      if (previewDate) {
        const date = `${previewDate[1] ?? `${today.slice(0, 4)}-`}${previewDate[2]}`;
        return noteFor(date, await wishesOn(date));
      }
      try {
        if (localStorage.getItem("festival") === today) return;
      } catch {}
      return noteFor(today, await wishesOn(today));
    };

    run().then((found) => {
      if (cancelled || !found) return;
      if (!preview) {
        try {
          localStorage.setItem("festival", today);
        } catch {}
      }
      setNote(found);
    }).catch(() => {}); // The popup is optional
    return () => { cancelled = true; };
  }, []);

  useEffect(() => { if (note) ref.current?.showModal(); }, [note]);

  if (!note) return null;
  const { date, list: [wish, ...others], quote } = note;
  const [title, message, detail] = wish ?? quote;
  const dismiss = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="fest-title"
      aria-describedby="fest-message"
      onClose={() => setNote(null)}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
      }}
    >
      <header className={styles.header}>
        <Arrows />
        <p><strong>{headerTitles[wish ? "wish" : "quote"]}</strong>{longDate(date)}</p>
        <button className={styles.close} type="button" aria-label="Dismiss greeting" onClick={dismiss}><FiX aria-hidden="true" /></button>
      </header>
      <div className={styles.content}>
        <div className={styles.main}>
          <div>
            {wish && <span className={styles.kind}>{kindOf(wish)}</span>}
            <h2 id="fest-title">{title}</h2>
            {wish && <p id="fest-message">{message}</p>}
            {wish && detail && <p className={styles.detail}>{detail}</p>}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- small picture, shown on request */}
          <img src={`/images/mail/${pictureFor(wish)}.png`} alt="" width={240} height={240} />
        </div>
        {others.length > 0 && <>
          <p className={styles.label}>Also today</p>
          <ul className={styles.others}>
            {others.map((other) => (
              <li key={other[0]}>
                <span className={styles.kind}>{kindOf(other)}</span>
                <h3>{other[0]}</h3>
                <p>{other[1]}</p>
                {other[2] && <p className={styles.detail}>{other[2]}</p>}
              </li>
            ))}
          </ul>
        </>}
        {wish && <p className={styles.label}>Quote of the Day</p>}
        <p id={wish ? undefined : "fest-message"} className={styles.quote}>{wish && <strong>{quote[0]}</strong>}{quote[1]}</p>
        <p className={styles.signature}>A personal note from <strong>ARUNPRANAV KS</strong></p>
      </div>
    </dialog>
  );
}
