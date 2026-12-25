"use client";

import { useEffect, useState } from "react";
import type { Entry } from "@/app/api/arena/medium/route";
import styles from "./Arena.module.scss";

type Lists = { studies: Entry[]; blogs: Entry[]; mediumOnly: Entry[] };

/** Medium no longer lets websites post by themselves, so this makes its own import tool quick to use */
export default function Writing() {
  const [lists, setLists] = useState<Lists | null>(null);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    fetch("/api/arena/medium").then((res) => (res.ok ? res.json() : Promise.reject())).then(setLists).catch(() => setFailed(true));
  }, []);

  async function copy(url: string) {
    await navigator.clipboard.writeText(url).then(() => setCopied(url), () => window.prompt("Copy this link", url));
  }

  const group = (heading: string, entries: Entry[]) => entries.length > 0 && (
    <div>
      <h3>{heading} ({entries.length})</h3>
      <ul className={styles.stories}>
        {entries.map(({ title, date, url, story }) => (
          <li key={url ?? story}>
            <span>{title}{date && <small>{date}</small>}</span>
            <div>
              {url && <a href={url} target="_blank" rel="noopener" aria-label={`View ${title} on the site`}>View</a>}
              {story
                ? <a href={story} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} on Medium`}>On Medium</a>
                : url && <button onClick={() => copy(url)} aria-label={`Copy the link of ${title}`}>{copied === url ? "Copied" : "Copy link"}</button>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className={`${styles.card} vivid-panel`}>
      <h2>Case studies and blogs</h2>
      <p className={styles.hint}>
        To post one on Medium: copy its link, open the Medium import page, paste it and press Import. Check the draft, then publish.
        Medium only tells this page about your ten newest stories, so check your profile before importing an older one again.
      </p>
      <a className={styles.linkButton} href="https://medium.com/p/import" target="_blank" rel="noopener noreferrer">Open Medium import</a>
      {failed && <p>The list could not be loaded. Reload the page to try again.</p>}
      {!failed && !lists && <p>Loading…</p>}
      {lists && <>
        {group("Case studies", lists.studies)}
        {group("Blog posts on this site", lists.blogs)}
        {group("Only on Medium, linked from the Blog page", lists.mediumOnly)}
      </>}
    </section>
  );
}
