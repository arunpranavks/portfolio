"use client";

import { useEffect, useState } from "react";
import styles from "./Arena.module.scss";

type Item = { title: string; url: string; story: string | null };

/** Medium no longer lets websites post by themselves, so this makes its own import tool quick to use */
export default function Medium() {
  const [items, setItems] = useState<Item[]>([]);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    fetch("/api/arena/medium").then((res) => (res.ok ? res.json() : Promise.reject())).then((data) => setItems(data.items)).catch(() => setFailed(true));
  }, []);

  async function copy(url: string) {
    await navigator.clipboard.writeText(url).then(() => setCopied(url), () => window.prompt("Copy this link", url));
  }

  return (
    <section className={`${styles.card} vivid-panel`}>
      <h2>Post case studies on Medium</h2>
      <p className={styles.hint}>
        Copy a link, open the Medium import page, paste it and press Import. Check the draft, then publish.
      </p>
      <a className={styles.linkButton} href="https://medium.com/p/import" target="_blank" rel="noopener noreferrer">Open Medium import</a>
      {failed && <p>The list could not be loaded. Reload the page to try again.</p>}
      <ul className={styles.stories}>
        {items.map(({ title, url, story }) => (
          <li key={url}>
            <span>{title}</span>
            {story
              ? <a href={story} target="_blank" rel="noopener noreferrer">On Medium</a>
              : <button onClick={() => copy(url)} aria-label={`Copy the link of ${title}`}>{copied === url ? "Copied" : "Copy link"}</button>}
          </li>
        ))}
      </ul>
    </section>
  );
}
