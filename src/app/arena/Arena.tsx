"use client";

import { FormEvent, PointerEvent, useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUp, FiEye, FiEyeOff, FiMenu, FiTrash2 } from "react-icons/fi";
import type { GalleryItem } from "@/lib/gallery";
import styles from "./Arena.module.scss";
import DailyEmail from "./DailyEmail";
import Writing from "./Writing";

const API = "/api/arena/photos";

// Redraws as JPEG: shrinks the file and drops GPS and other metadata. The photo keeps its full shape.
async function shrink(file: File) {
  const img = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 2000 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no()), "image/jpeg", 0.85));
  return { blob, width: canvas.width, height: canvas.height };
}

const snapshot = (items: GalleryItem[]) => JSON.stringify(items.map(({ id, title, hidden, deleted }) => ({ id, title, hidden, deleted })));

// Deleted default photos wait at the end of the list, out of sight, until they are brought back
const deletedLast = (items: GalleryItem[]) => [...items.filter((i) => !i.deleted), ...items.filter((i) => i.deleted)];

export default function Arena() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null); // null: still checking
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [saved, setSaved] = useState<GalleryItem[]>([]);
  const [storage, setStorage] = useState(true);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const pointer = useRef<{ id: number; y: number } | null>(null);
  const changed = snapshot(items) !== snapshot(saved);
  const shown = items.filter((item) => !item.deleted);
  const deleted = items.length - shown.length;
  const locked = busy || !storage;

  /** Sends a request. Returns the answer, or null after showing what went wrong. */
  async function call(url: string, init?: RequestInit) {
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch(url, init);
      const data = await res.json().catch(() => ({}));
      if (res.ok) return data;
      if (res.status === 401) setSignedIn(false);
      setMessage(data.error ?? "Something went wrong. Try again.");
    } catch {
      setMessage("No connection. Try again.");
    } finally {
      setBusy(false);
    }
    return null;
  }

  async function load() {
    const data = await call(API);
    if (!data) return;
    const all = deletedLast(data.items);
    setItems(all);
    setSaved(all);
    setStorage(data.storage);
    setSignedIn(true);
  }

  useEffect(() => {
    // A 401 here only means "not signed in yet", so it shows no error
    load().then(() => setSignedIn((s) => { if (s === false) setMessage(""); return s ?? false; }));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on opening the page
  }, []);

  useEffect(() => {
    if (!changed) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [changed]);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    if (!(await call("/api/arena/login", { method: "POST", body: JSON.stringify({ password }) }))) return;
    if (changed) setSignedIn(true); // Signed in again half way: keep the unsaved edits
    else await load();
  }

  async function logout() {
    if (changed && !confirm("Sign out without saving your changes?")) return;
    if (!(await call("/api/arena/login", { method: "DELETE" }))) return;
    setItems([]);
    setSaved([]);
    setSignedIn(false);
  }

  async function upload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const form = new FormData(el);
    setBusy(true);
    setMessage("");
    try {
      const { blob, width, height } = await shrink(form.get("file") as File);
      form.set("file", blob, "photo.jpg");
      form.set("width", String(width));
      form.set("height", String(height));
    } catch {
      setBusy(false);
      return setMessage("Could not read this photo. Use JPG or PNG.");
    }
    const data = await call(API, { method: "POST", body: form });
    if (!data) return;
    setItems((all) => [data.item, ...all]);
    setSaved((all) => [data.item, ...all]);
    setMessage("Uploaded. It is now first in the gallery.");
    el.reset();
  }

  async function save() {
    if (items.some((item) => !item.title.trim())) return setMessage("Every photo needs a name.");
    const sent = items.map((item) => ({ ...item, title: item.title.trim() }));
    if (!(await call(API, { method: "PUT", body: JSON.stringify({ items: JSON.parse(snapshot(sent)) }) }))) return;
    setItems(sent);
    setSaved(sent);
    setMessage("Saved. The gallery is updated.");
  }

  async function remove(item: GalleryItem) {
    if (!confirm(item.uploaded ? `Delete "${item.title}" for good? This cannot be undone.` : `Delete "${item.title}" from the gallery? You can bring default photos back later.`)) return;
    if (!(await call(API, { method: "DELETE", body: JSON.stringify({ id: item.id }) }))) return;
    const without = (all: GalleryItem[]) => item.uploaded
      ? all.filter((p) => p.id !== item.id)
      : deletedLast(all.map((p) => (p.id === item.id ? { ...p, deleted: true } : p)));
    setItems(without);
    setSaved(without);
    setMessage("Deleted.");
  }

  const edit = (id: string, change: Partial<GalleryItem>) =>
    setItems((all) => all.map((item) => (item.id === id ? { ...item, ...change } : item)));

  function move(from: number, to: number) {
    if (busy || to < 0 || to >= shown.length || from === to) return;
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    setItems(next);
    setMessage(`${items[from].title}: now number ${to + 1} of ${shown.length}. Not saved yet.`);
  }

  function step(button: HTMLButtonElement, from: number, to: number) {
    move(from, to);
    // The row moves in the page, which can drop the focus
    requestAnimationFrame(() => {
      button.focus({ preventScroll: true });
      button.closest("li")?.scrollIntoView({ block: "nearest" });
    });
  }

  // Dragging: a line shows where the photo will land, and it moves once, on release
  const target = (y: number, from: number) => {
    const rows = [...(list.current?.children ?? [])].map((row) => row.getBoundingClientRect());
    const before = rows.filter((r, i) => i !== from && r.top + r.height / 2 < y).length;
    return before;
  };
  function grab(e: PointerEvent<HTMLSpanElement>, from: number) {
    if (e.button !== 0 || pointer.current || locked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.current = { id: e.pointerId, y: e.clientY };
    setDrag({ from, to: from });
    const scroll = () => {
      if (!pointer.current) return;
      const { y } = pointer.current;
      const edge = 90;
      const speed = y < edge ? y - edge : y > innerHeight - edge ? y - innerHeight + edge : 0;
      if (speed) {
        scrollBy({ top: Math.max(-14, Math.min(14, speed / 5)), behavior: "instant" });
        const to = target(y, from);
        setDrag((d) => (d && d.to !== to ? { from, to } : d));
      }
      requestAnimationFrame(scroll);
    };
    requestAnimationFrame(scroll);
  }
  function follow(e: PointerEvent<HTMLSpanElement>, from: number) {
    if (pointer.current?.id !== e.pointerId) return;
    pointer.current.y = e.clientY;
    const to = target(e.clientY, from);
    setDrag((d) => (d && d.to !== to ? { from, to } : d));
  }
  function drop(e: PointerEvent<HTMLSpanElement>, from: number, keep: boolean) {
    if (pointer.current?.id !== e.pointerId) return;
    pointer.current = null;
    setDrag(null);
    if (keep) move(from, target(e.clientY, from));
  }
  useEffect(() => {
    if (!drag) return;
    const cancel = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      pointer.current = null;
      setDrag(null);
    };
    addEventListener("keydown", cancel);
    return () => removeEventListener("keydown", cancel);
  }, [drag]);

  const line = (i: number) => {
    if (!drag || drag.from === drag.to) return "";
    if (i === drag.from) return styles.dragged;
    if (i !== drag.to) return "";
    return drag.to < drag.from ? styles.dropBefore : styles.dropAfter;
  };

  const status = <p role="status" className={styles.status}>{message}</p>;

  if (signedIn === null) return <div className={styles.login} data-admin><p>Loading…</p></div>;

  if (!signedIn) {
    return (
      <div className={styles.login} data-admin>
        <form onSubmit={login} className={`${styles.card} vivid-panel`}>
          <h1>Admin</h1>
          <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
          <button className={styles.primary} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          {status}
        </form>
      </div>
    );
  }

  return (
    <div className={styles.panel} data-admin>
      <div className={styles.top}>
        <h1>Admin</h1>
        <a href="/gallery" target="_blank" rel="noopener">View gallery</a>
        <button onClick={logout} disabled={busy}>Sign out</button>
      </div>

      {!storage && (
        <p className={styles.warning} role="alert">
          Photo storage is not connected here, so only the default photos show and nothing can be saved.
          Check BLOB_READ_WRITE_TOKEN, then reload.
        </p>
      )}

      <form onSubmit={upload} className={`${styles.card} vivid-panel`}>
        <h2>Add a photo</h2>
        <label>Photo<input type="file" name="file" accept="image/*" required /></label>
        <label>Achievement name<input name="title" maxLength={80} required /></label>
        <button className={styles.primary} disabled={locked}>{busy ? "Working…" : "Upload"}</button>
      </form>

      <DailyEmail />

      <Writing />

      <section>
        <h2>Gallery photos ({shown.length})</h2>
        <p className={styles.hint}>Drag a photo by its handle, or use the arrows. Then press Save changes.</p>
        <ol ref={list} className={styles.list}>
          {shown.map((item, i) => (
            <li key={item.id} className={`${styles.row} vivid-panel ${item.hidden ? styles.hidden : ""} ${line(i)}`}>
              <span
                className={styles.handle}
                aria-hidden="true"
                onPointerDown={(e) => grab(e, i)}
                onPointerMove={(e) => follow(e, i)}
                onPointerUp={(e) => drop(e, i, true)}
                onPointerCancel={(e) => drop(e, i, false)}
              ><FiMenu />{i + 1}</span>
              {/* eslint-disable-next-line @next/next/no-img-element -- small admin preview */}
              <img src={item.src} alt="" loading="lazy" draggable={false} />
              <div className={styles.name}>
                <input
                  value={item.title}
                  maxLength={80}
                  disabled={locked}
                  aria-label={`Name of photo ${i + 1}`}
                  aria-invalid={!item.title.trim()}
                  onChange={(e) => edit(item.id, { title: e.target.value })}
                />
                <small>{item.uploaded ? "Uploaded" : "Default photo"}{item.hidden && " · Hidden from the gallery"}</small>
              </div>
              <div className={styles.actions}>
                <button aria-label={`Move ${item.title} up`} title="Move up" aria-disabled={locked || i === 0} onClick={(e) => !locked && step(e.currentTarget, i, i - 1)}><FiArrowUp /></button>
                <button aria-label={`Move ${item.title} down`} title="Move down" aria-disabled={locked || i === shown.length - 1} onClick={(e) => !locked && step(e.currentTarget, i, i + 1)}><FiArrowDown /></button>
                <button aria-label={`${item.hidden ? "Show" : "Hide"} ${item.title}`} title={item.hidden ? "Show" : "Hide"} disabled={locked} onClick={() => edit(item.id, { hidden: !item.hidden })}>{item.hidden ? <FiEyeOff /> : <FiEye />}</button>
                <button aria-label={`Delete ${item.title}`} title="Delete" disabled={locked} onClick={() => remove(item)}><FiTrash2 /></button>
              </div>
            </li>
          ))}
        </ol>
        {deleted > 0 && (
          <button className={styles.restore} disabled={locked} onClick={() => {
            setItems((all) => all.map((item) => ({ ...item, deleted: false })));
            setMessage("Default photos are back at the end of the list. Not saved yet.");
          }}>Bring back deleted default photos ({deleted})</button>
        )}
      </section>

      <div className={styles.saveBar}>
        {status}
        {changed && <button onClick={() => { setItems(saved); setMessage("Changes undone."); }} disabled={busy}>Undo</button>}
        <button className={styles.primary} onClick={save} disabled={locked || !changed}>{busy ? "Working…" : "Save changes"}</button>
      </div>
    </div>
  );
}
