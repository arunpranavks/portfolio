"use client";

import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { days, fixed, isKey, moving, observances, weekdayGreeting, wishes, type Wish } from "./festivals";
import styles from "./Festival.module.scss";

export function Festival() {
  const ref = useRef<HTMLDialogElement>(null);
  const [wish, setWish] = useState<Wish | null>(null);

  useEffect(() => {
    if (location.pathname === "/arena") return; // Not over the admin panel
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

    const greetingFor = async (date: string): Promise<Wish> => {
      const day = date.slice(5);
      const known = moving[date] ?? fixed[day];
      if (known) return wishes[known];
      const { key: calendar }: { key?: unknown } = await fetch(`/api/today?date=${date}`)
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({}));
      const key = isKey(calendar) ? calendar : (weekdayGreeting(date) ?? observances[day]);
      return key ? wishes[key] : (days[day] ?? quoteFor(date));
    };

    const run = async () => {
      if (preview === "quote") return quoteFor(today);
      if (preview && !previewDate) return isKey(preview) ? wishes[preview] : undefined;
      if (previewDate) return greetingFor(`${previewDate[1] ?? `${today.slice(0, 4)}-`}${previewDate[2]}`);
      try {
        if (localStorage.getItem("festival") === today) return;
      } catch {}
      return greetingFor(today);
    };

    run().then((found) => {
      if (cancelled || !found) return;
      if (!preview) {
        try {
          localStorage.setItem("festival", today);
        } catch {}
      }
      setWish(found);
    }).catch(() => {}); // The popup is optional
    return () => { cancelled = true; };
  }, []);

  useEffect(() => { if (wish) ref.current?.showModal(); }, [wish]);

  if (!wish) return null;
  const [title, message] = wish;
  const dismiss = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="fest-title"
      aria-describedby="fest-message"
      onClose={() => setWish(null)}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
      }}
    >
      <div className={`${styles.surface} vivid-hero`}>
        <header className={styles.header}>
          <button className={styles.close} type="button" aria-label="Dismiss greeting" onClick={dismiss}><FiX aria-hidden="true" /></button>
        </header>
        <div className={styles.content}>
          <div className={styles.sculpture} aria-hidden="true"><i /><i /><i /><span /></div>
          <p className={styles.eyebrow}><span /> A NOTE FOR TODAY</p>
          <h2 id="fest-title">{title}</h2>
          <p id="fest-message" className={styles.message}>{message}</p>
          <div className={styles.signature}><span>A personal note from</span><strong>ARUNPRANAV KS</strong></div>
        </div>
      </div>
    </dialog>
  );
}
