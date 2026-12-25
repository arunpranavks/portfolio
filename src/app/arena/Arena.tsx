"use client";

import { FormEvent, useEffect, useState } from "react";

type Photo = { url: string; title: string };

// Redraws as JPEG: shrinks the file and drops GPS and other metadata
async function shrink(file: File) {
  const img = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 2000 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no()), "image/jpeg", 0.85));
}

const box = { padding: 12, fontSize: 16, borderRadius: 8, border: "1px solid #888", background: "transparent", color: "inherit", minHeight: 44 };

export default function Arena() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const res = await fetch("/api/arena/photos");
    if (res.ok) setPhotos(await res.json());
    else if (res.status !== 401) {
      setPhotos((p) => p ?? []); // signed in, but storage is not reachable
      setMessage("Signed in, but photos could not load. Check BLOB_READ_WRITE_TOKEN.");
    }
  };
  useEffect(() => { load(); }, []);

  async function send(url: string, init: RequestInit, done: string) {
    setBusy(true);
    const res = await fetch(url, init);
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? done : data.error ?? "Something went wrong");
    if (res.ok) await load();
    setBusy(false);
    return res.ok;
  }

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    await send("/api/arena/login", { method: "POST", body: JSON.stringify({ password }) }, "");
  }

  async function upload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const form = new FormData(el);
    try {
      form.set("file", await shrink(form.get("file") as File), "photo.jpg");
    } catch {
      return setMessage("Could not read this image. Use JPG or PNG.");
    }
    if (await send("/api/arena/photos", { method: "POST", body: form }, "Uploaded")) el.reset();
  }

  return (
    <div style={{ width: "100%", maxWidth: 480, display: "grid", gap: 16, padding: 16 }}>
      <h1>Arena</h1>
      {photos === null ? (
        <form onSubmit={login} style={{ display: "grid", gap: 12 }}>
          <input style={box} type="password" name="password" placeholder="Password" aria-label="Password" autoComplete="current-password" required />
          <button style={box} disabled={busy}>Sign in</button>
        </form>
      ) : (
        <>
          <form onSubmit={upload} style={{ display: "grid", gap: 12 }}>
            <input style={box} type="file" name="file" aria-label="Photo" accept="image/*" required />
            <input style={box} name="title" placeholder="Achievement title" aria-label="Achievement title" maxLength={80} required />
            <button style={box} disabled={busy}>{busy ? "Working…" : "Upload photo"}</button>
          </form>
          {photos.map((p) => (
            <div key={p.url} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small admin preview from Blob storage */}
              <img src={p.url} alt="" width={72} height={72} style={{ objectFit: "cover", borderRadius: 8 }} />
              <span style={{ flex: 1 }}>{p.title}</span>
              <button style={box} disabled={busy} onClick={() => confirm(`Delete "${p.title}"?`) &&
                send("/api/arena/photos", { method: "DELETE", body: JSON.stringify({ url: p.url }) }, "Deleted")}>Delete</button>
            </div>
          ))}
          <button style={box} onClick={async () => { await fetch("/api/arena/login", { method: "DELETE" }); setPhotos(null); }}>Sign out</button>
        </>
      )}
      <p role="status">{message}</p>
    </div>
  );
}
