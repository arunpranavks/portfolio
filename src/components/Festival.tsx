"use client";

import { useEffect, useRef, useState } from "react";

// Fixed dates repeat every year (MM-DD). Moving dates need a new entry each year.
const fixed: Record<string, string> = {
  "01-01": "newyear", "01-26": "republic", "04-14": "puthandu", "08-15": "independence", "12-25": "christmas",
};
// 2027, Tamil Nadu holiday list
const moving: Record<string, string> = {
  "2027-01-15": "pongal", "2027-03-10": "eid", "2027-09-04": "vinayagar", "2027-10-08": "ayudha", "2027-10-28": "diwali",
};

const wishes = {
  christmas: ["Merry Christmas", "Wishing you peace, joy and a warm celebration.", "#0B3D2E", "tree"],
  newyear: ["Happy New Year", "Wishing you a healthy and successful year.", "#141B3D", "spark"],
  pongal: ["Happy Pongal", "May your home overflow with joy and plenty.", "#5A2E0E", "pot"],
  republic: ["Happy Republic Day", "Proud to celebrate our Constitution.", "#0F2557", "flag"],
  eid: ["Eid Mubarak", "Wishing you and your family peace and happiness.", "#0C3B3B", "moon"],
  puthandu: ["Happy Tamil New Year", "இனிய புத்தாண்டு நல்வாழ்த்துகள்", "#3B1F4A", "spark"],
  independence: ["Happy Independence Day", "Jai Hind!", "#0F2557", "flag"],
  vinayagar: ["Happy Vinayagar Chaturthi", "Wishing you wisdom and new beginnings.", "#4A1D1D", "lamp"],
  ayudha: ["Happy Ayudha Pooja", "Here’s to the tools that help us build.", "#3D2A08", "lamp"],
  diwali: ["Happy Diwali", "May your days be bright and safe.", "#2A1045", "lamp"],
} as const;
type Key = keyof typeof wishes;

const star = (x: number, y: number, s = 1) => (
  <path key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`} fill="#FFD66B" d="M0-10 3-3 10 0 3 3 0 10-3 3-10 0-3-3Z" />
);

const art = {
  tree: <><path fill="#2FA36B" d="M160 30 205 85h-20l35 45H100l35-45h-20Z" /><rect x="150" y="130" width="20" height="18" fill="#8A5A3B" />{star(160, 28, 1.4)}<circle cx="145" cy="98" r="6" fill="#F25F5C" /><circle cx="180" cy="115" r="6" fill="#FFD66B" /></>,
  lamp: <><path fill="#C8642D" d="M100 110h120q-10 35-60 35t-60-35Z" /><path className="flame" fill="#FFC13B" d="M160 45q30 35 0 62-30-27 0-62Z" /></>,
  pot: <><path fill="#B5562B" d="M110 70h100l-8 12q25 25 8 50-20 18-50 18t-50-18q-17-25 8-50Z" /><path fill="#FFF6E5" d="M112 70q8-25 28-12 18-28 40 0 22-10 28 12Z" /></>,
  flag: <><rect x="105" y="30" width="4" height="120" fill="#ddd" /><rect x="109" y="35" width="105" height="22" fill="#FF9933" /><rect x="109" y="57" width="105" height="22" fill="#fff" /><rect x="109" y="79" width="105" height="22" fill="#138808" /><circle cx="161" cy="68" r="8" fill="none" stroke="#000080" strokeWidth="2" /></>,
  moon: <><path fill="#FFD66B" d="M175 35a60 60 0 1 0 35 100 50 50 0 0 1-35-100Z" />{star(215, 70, 1.2)}</>,
  spark: <>{star(160, 80, 4)}{star(90, 50, 1.6)}{star(235, 120, 2)}</>,
};

export function Festival() {
  const ref = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState<Key | null>(null);

  useEffect(() => {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
    const preview = new URLSearchParams(location.search).get("festival");
    const found = preview ?? moving[today] ?? fixed[today.slice(5)];
    if (!found || !Object.hasOwn(wishes, found)) return;
    try {
      if (!preview && localStorage.getItem("festival") === today) return;
      localStorage.setItem("festival", today);
    } catch {}
    setKey(found as Key);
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
        .fest button{min-height:48px;padding:0 40px;border:0;border-radius:999px;color:#161616;font-size:16px;font-weight:600;cursor:pointer;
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
