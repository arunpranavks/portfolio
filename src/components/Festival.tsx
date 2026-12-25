"use client";

import { useEffect, useRef, useState } from "react";
import { fixed, isKey, moving, observances, weekdayGreeting, wishes, type Key, type Picture } from "./festivals";

const star = (x: number, y: number, s = 1) => (
  <path key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`} fill="#FFD66B" d="M0-10 3-3 10 0 3 3 0 10-3 3-10 0-3-3Z" />
);

const art: Record<Picture, React.ReactNode> = {
  tree: <><path fill="#2FA36B" d="M160 30 205 85h-20l35 45H100l35-45h-20Z" /><rect x="150" y="130" width="20" height="18" fill="#8A5A3B" />{star(160, 28, 1.4)}<circle cx="145" cy="98" r="6" fill="#F25F5C" /><circle cx="180" cy="115" r="6" fill="#FFD66B" /></>,
  lamp: <><path fill="#C8642D" d="M100 110h120q-10 35-60 35t-60-35Z" /><path className="flame" fill="#FFC13B" d="M160 45q30 35 0 62-30-27 0-62Z" /></>,
  pot: <><path fill="#B5562B" d="M110 70h100l-8 12q25 25 8 50-20 18-50 18t-50-18q-17-25 8-50Z" /><path fill="#FFF6E5" d="M112 70q8-25 28-12 18-28 40 0 22-10 28 12Z" /></>,
  flag: <><rect x="105" y="30" width="4" height="120" fill="#ddd" /><rect x="109" y="35" width="105" height="22" fill="#FF9933" /><rect x="109" y="57" width="105" height="22" fill="#fff" /><rect x="109" y="79" width="105" height="22" fill="#138808" /><circle cx="161" cy="68" r="8" fill="none" stroke="#000080" strokeWidth="2" /></>,
  moon: <><path fill="#FFD66B" d="M175 35a60 60 0 1 0 35 100 50 50 0 0 1-35-100Z" />{star(215, 70, 1.2)}</>,
  globe: <><circle cx="160" cy="90" r="52" fill="#3B82C4" /><path fill="#5CC08B" d="M125 62q22-20 42-8 4 16-14 20-4 18-20 14-16-8-8-26ZM172 92q22-8 32 6-4 26-26 34-14-20-6-40Z" /></>,
  book: <><path fill="#FFF6E5" d="M160 60q-28-18-62-8v72q34-10 62 8 28-18 62-8V52q-34-10-62 8Z" /><path fill="none" stroke="#C8642D" strokeWidth="4" d="M160 60v72" /></>,
  shield: <><path fill="#3FB6A8" d="M160 32q24 16 50 16 0 66-50 92-50-26-50-92 26 0 50-16Z" /><path fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" d="m138 86 16 16 30-34" /></>,
  heart: <path fill="#F2789F" d="M160 138q-58-38-58-70 2-30 30-30 20 0 28 20 8-20 28-20 28 0 30 30 0 32-58 70Z" />,
  spark: <>{star(160, 80, 4)}{star(90, 50, 1.6)}{star(235, 120, 2)}</>,
};

export function Festival() {
  const ref = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState<Key | null>(null);

  useEffect(() => {
    let cancelled = false;
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
    // Preview with ?festival=kalam, ?festival=d09-15 or ?festival=d2028-10-17
    const preview = new URLSearchParams(location.search).get("festival");
    const previewDate = preview?.match(/^d(\d{4}-)?(\d{2}-\d{2})$/);

    const greetingFor = async (date: string) => {
      const day = date.slice(5);
      const known = moving[date] ?? fixed[day];
      if (known) return known;
      const { key: calendar }: { key?: unknown } = await fetch(`/api/today?date=${date}`)
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({}));
      return isKey(calendar) ? calendar : (weekdayGreeting(date) ?? observances[day]);
    };

    const run = async () => {
      if (preview && !previewDate) return isKey(preview) ? preview : undefined;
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
      setKey(found);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => { if (key) ref.current?.showModal(); }, [key]);

  if (!key) return null;
  const [title, message, color, picture] = wishes[key];
  return (
    <dialog ref={ref} className="fest" aria-labelledby="fest-title" style={{ ["--c" as string]: color }} onClose={() => setKey(null)}>
      <style>{`
        .fest{width:min(640px,calc(100% - 32px));max-height:92dvh;overflow:auto;box-sizing:border-box;padding:40px;text-align:center;color:#fff;
          border:1px solid rgba(255,255,255,.28);border-radius:32px;
          background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,0) 38%),radial-gradient(120% 90% at 100% 100%,rgba(255,190,90,.35),transparent 60%),var(--c);
          box-shadow:0 40px 100px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.45)}
        .fest::backdrop{background:rgba(5,8,15,.7);backdrop-filter:blur(10px)}
        .fest svg{width:100%;max-height:36dvh;filter:drop-shadow(0 12px 24px rgba(0,0,0,.35))}
        .fest h2{font-family:var(--font-name),Georgia,serif;font-size:clamp(30px,6vw,48px);margin:16px 0 8px}
        .fest p{font-size:clamp(16px,2.4vw,19px);margin:0 0 16px}
        .fest .fest-shine{display:block;font-size:clamp(22px,4vw,30px);background-image:linear-gradient(100deg,#FFE9B0,#fff 50%,#FFD27A)}
        .fest button{min-height:48px;padding:0 40px;border:0;border-radius:999px;color:#161616;font-family:inherit;font-size:16px;font-weight:600;cursor:pointer;
          background:linear-gradient(180deg,#fff,#E9E4DA);box-shadow:0 8px 24px rgba(0,0,0,.3)}
        @media (max-width:600px){.fest{width:100%;max-width:100%;margin:auto 0 0;padding:28px 20px calc(24px + env(safe-area-inset-bottom));border-radius:32px 32px 0 0}.fest button{width:100%}}
        @media (prefers-reduced-motion:no-preference){.fest[open]{animation:rise .45s cubic-bezier(.2,.8,.2,1)}.flame{animation:glow 1.2s ease-in-out infinite alternate}}
        @keyframes rise{from{transform:translateY(32px) scale(.96);opacity:0}}
        @keyframes glow{to{opacity:.7}}
      `}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">{art[picture]}{star(45, 35)}{star(275, 45, 1.3)}</svg>
      <h2 id="fest-title">{title}</h2>
      <p>{message}</p>
      <p className="signature fest-shine">Arunpranav KS</p>
      <button type="button" onClick={() => ref.current?.close()}>Continue to site</button>
    </dialog>
  );
}
