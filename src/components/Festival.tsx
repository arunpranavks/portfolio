"use client";

import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { headerTitles, longDate } from "@/lib/mail-header";
import { Arrows } from "./Arrows";
import { fixed, isKey, moving, wishFor, wishes, type Wish } from "./festivals";
import { pictureFor } from "./pictures";
import styles from "./Festival.module.scss";

/** Ordinary days have a quote only */
type Note = { date: string; wish?: Wish; quote: Wish };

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

    const wishOn = async (date: string) => {
      // The calendar is only needed when the date is not in our own lists
      const known = moving[date] ?? fixed[date.slice(5)];
      const { key }: { key?: unknown } = known ? {} : await fetch(`/api/today?date=${date}`)
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({}));
      return wishFor(date, key);
    };

    const noteFor = async (date: string, wish?: Wish): Promise<Note> => ({ date, wish, quote: await quoteFor(date) });

    const run = async () => {
      if (preview === "quote") return noteFor(today);
      if (preview && !previewDate) return isKey(preview) ? noteFor(today, wishes[preview]) : undefined;
      if (previewDate) {
        const date = `${previewDate[1] ?? `${today.slice(0, 4)}-`}${previewDate[2]}`;
        return noteFor(date, await wishOn(date));
      }
      try {
        if (localStorage.getItem("festival") === today) return;
      } catch {}
      return noteFor(today, await wishOn(today));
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
  const { date, wish, quote } = note;
  const [title, message] = wish ?? quote;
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
            <h2 id="fest-title">{title}</h2>
            {wish && <p id="fest-message">{message}</p>}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- small picture, shown on request */}
          <img src={`/images/mail/${pictureFor(wish)}.png`} alt="" width={240} height={240} />
        </div>
        {wish && <p className={styles.label}>Quote of the Day</p>}
        <p id={wish ? undefined : "fest-message"} className={styles.quote}>{quote[1]}</p>
        <p className={styles.signature}>A personal note from <strong>ARUNPRANAV KS</strong></p>
      </div>
    </dialog>
  );
}
