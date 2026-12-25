import nodemailer from "nodemailer";
import { baseURL } from "@/app/resources";
import { person } from "@/app/resources/content";
import { wishes, type Key, type Wish } from "@/components/festivals";
import { longDate } from "./mail-header";
import { noteFor } from "./today";
import { makeToken, type Subscriber } from "./subscribers";

export const sender = () => process.env.GMAIL_USER?.trim() ?? "";
// Google shows app passwords in groups of four. The spaces are not part of the password
const password = () => process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "") ?? "";
export const mailReady = () => !!sender() && !!password();

const connect = () => {
  if (!mailReady()) throw new Error("GMAIL_USER and GMAIL_APP_PASSWORD must be set");
  return nodemailer.createTransport({
    ...(process.env.SMTP_URL ? { url: process.env.SMTP_URL } : { host: "smtp.gmail.com", port: 465, secure: true }),
    auth: { user: sender(), pass: password() },
    pool: true,
    maxConnections: 3,
    rateDelta: 1000,
    rateLimit: 3, // A steady pace, as Google asks
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  });
};

const esc = (text: string) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

// Email programs ignore most modern CSS, so this uses tables and inline styles.
// Apple Mail and some others use the dark colours below. Gmail ignores them and darkens the page by itself,
// but leaves pictures alone, so the header is a picture.
const page = ({ header, alt, preview, body, footer }: { header: string; alt: string; preview: string; body: string; footer: string }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark">
<style>@media (prefers-color-scheme: dark) {
  .back { background: #0B0305 !important; } .card { background: #180609 !important; border-color: #4A1A22 !important; }
  .text { color: #FFF6F3 !important; } .soft { color: #D9B5B0 !important; } .accent { color: #FF9A8A !important; } .line { border-color: #4A1A22 !important; }
}</style></head>
<body class="back" style="margin:0;padding:0;background:#F7F1F0;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(preview)}</div>
<table role="presentation" class="back" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F1F0;"><tr><td align="center" style="padding:24px 8px;">
<table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #EAD9DC;border-radius:16px;border-collapse:separate;overflow:hidden;font-family:Helvetica,Arial,sans-serif;">
<tr><td bgcolor="#8E1D28" style="border-radius:15px 15px 0 0;font-size:20px;line-height:1.3;font-weight:bold;color:#FFFFFF;"><img src="${esc(`${baseURL}/mail-header?${header}`)}" width="560" alt="${esc(alt)}" style="display:block;width:100%;height:auto;border:0;border-radius:15px 15px 0 0;"></td></tr>
<tr><td class="text" style="padding:28px 24px;color:#1F0A0E;">${body}</td></tr>
<tr><td class="soft line" style="padding:20px 24px;border-top:1px solid #EAD9DC;font-size:12px;line-height:1.8;color:#7A3B40;">${footer}</td></tr>
</table></td></tr></table></body></html>`;

const link = (href: string, text: string) => `<a class="accent" href="${esc(href)}" style="color:#A52E36;">${text}</a>`;
const signature = `<p style="margin:32px 0 0;font-size:15px;line-height:1.6;">Regards,<br><strong>${esc(person.name)}</strong></p>`;
// Older subscribers gave no name. The site owner's own address needs none
const helloText = ({ email, name }: Subscriber) => `Hi ${name || (email === sender().toLowerCase() ? "Arunpranav" : "there")},`;
const hello = (person: Subscriber) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;">${esc(helloText(person))}<br>Greetings!</p>`;

// Original drawings in public/images/mail, chosen by festival
const pictures: Record<string, Key[]> = {
  tree: ["christmas", "christmaseve"],
  fireworks: ["newyear"],
  pot: ["pongal", "bhogi", "kaanum", "sankranti", "puthandu", "ugadi", "gudipadwa", "vishu", "vaisakhi", "bihu"],
  pookalam: ["onam"],
  moon: ["eid", "bakrid", "ramadan", "milad", "hazratali"],
  lamp: ["diwali", "naraka", "govardhan", "bhaidooj", "karwa", "chhath", "navratri", "durga", "rathyatra", "gurunanak", "gobindsingh", "ravidas", "dayanand", "chetichand", "parsi"],
  colours: ["holi"],
  rakhi: ["rakhi"],
  feather: ["janmashtami"],
  trident: ["shivaratri"],
  modak: ["vinayagar"],
  bow: ["ramnavami", "dussehra"],
  lotus: ["buddha", "mahavir", "yoga"],
  cross: ["goodfriday"],
  wheel: ["republic", "independence", "constitution", "unity", "gandhi", "netaji", "kargil", "navy", "ncc"],
  book: ["thiruvalluvar", "vasant", "valmiki", "bharathiyar", "teachers", "education", "youth", "kalam", "kamarajar", "maths"],
  gear: ["ayudha", "engineers", "technology", "science", "handloom", "labour"],
  lock: ["privacy", "saferinternet", "backup", "password", "computersecurity"],
  plant: ["earth", "environment", "water"],
  heart: ["mothers", "fathers", "women", "friendship", "doctors", "health", "mentalhealth", "humanrights"],
};
/** Quote-only days share one picture. Special days without their own drawing get the star */
const pictureFor = (wish?: Wish) =>
  wish ? Object.keys(pictures).find((name) => pictures[name].some((key) => wishes[key] === wish)) ?? "star" : "quote";

const site = baseURL.replace("https://", "");

/** Leaves the name out: anyone can type any name next to somebody else's address */
export async function sendConfirmation(reader: Subscriber) {
  const { email } = reader;
  const url = `${baseURL}/subscribe/confirm?t=${makeToken(reader, "confirm")}`;
  const transport = connect();
  try {
    await transport.sendMail({
      from: { name: person.name, address: sender() },
      to: { name: "", address: email },
      subject: "Please confirm your subscription",
      text: `Hello,\n\nThank you for your interest in the daily note from ${person.name}: a short wish or quote each morning.\n\nPlease confirm your email address:\n${url}\n\nThe link works for two days. If you did not ask for this, ignore this email and you will not hear from us again.\n\nRegards,\n${person.name}\n${baseURL}`,
      html: page({
        header: "kind=confirm",
        alt: "Confirm your subscription",
        preview: "One tap to confirm your email address.",
        body: `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Hello,</p><p style="margin:0 0 24px;font-size:16px;line-height:1.6;">Thank you for your interest in my daily note: a short wish or quote each morning. Please confirm that this is your email address.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#A52E36" style="border-radius:24px;"><a href="${esc(url)}" style="display:inline-block;padding:14px 28px;font-size:16px;font-weight:bold;color:#FFFFFF;text-decoration:none;">Confirm subscription</a></td></tr></table>
<p class="soft" style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#7A3B40;">The link works for two days.</p>${signature}`,
        footer: `If you did not ask for this, ignore this email and you will not hear from me again.<br>${link(baseURL, site)}`,
      }),
    });
  } finally {
    transport.close();
  }
}

async function dailyEmail(date: string) {
  const { wish, quote } = await noteFor(date);
  const day = longDate(date)!.join(", ");
  const [title, message] = wish ?? quote;
  const heading = wish ? "Quote and Wish of the Day" : "Quote of the Day";
  const quoteHtml = `<p style="margin:0;padding-left:16px;border-left:3px solid #C73E44;font-size:18px;line-height:1.6;">${esc(quote[1])}</p>`;
  const content = `<h1 style="margin:0${wish ? " 0 8px" : ""};font-size:22px;line-height:1.3;">${esc(title)}</h1>${wish ? `<p style="margin:0;font-size:16px;line-height:1.6;">${esc(message)}</p>` : ""}`;

  return (reader: Subscriber) => {
    const { email } = reader;
    const token = makeToken(reader, "leave");
    const leave = `${baseURL}/subscribe/leave?t=${token}`;
    return {
      from: { name: person.name, address: sender() },
      to: { name: "", address: email },
      subject: `${title} | Daily note from Arunpranav`,
      // Gives the reader's email program its own Unsubscribe button
      headers: {
        "List-Unsubscribe": `<${baseURL}/api/subscribe/leave?t=${token}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
      text: `${heading}\n${day}\n\n${helloText(reader)}\nGreetings!\n\n${wish ? `${title}\n${message}\n\n` : ""}Quote of the day\n${quote[1]}\n\nRegards,\n${person.name}\n${baseURL}\n\nYou receive this because you subscribed at ${site}.\nUnsubscribe: ${leave}`,
      html: page({
        header: `kind=${wish ? "wish" : "quote"}&date=${date}`,
        alt: `${heading}. ${day}`,
        preview: wish ? message : quote[1],
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;"><tr>
<td class="text" valign="middle" style="color:#1F0A0E;">${hello(reader)}${content}</td>
<td width="120" valign="middle" align="right" style="padding-left:12px;"><img src="${baseURL}/images/mail/${pictureFor(wish)}.png" width="108" height="108" alt="" style="display:block;border:0;"></td></tr></table>
${wish ? `<div class="accent" style="margin:0 0 10px;font-size:14px;font-weight:bold;color:#A52E36;">Quote of the Day</div>` : ""}${quoteHtml}${signature}`,
        footer: `You receive this because you subscribed at ${link(baseURL, "Arunpranav’s website")}.<br>${link(leave, "Unsubscribe")}`,
      }),
    };
  };
}

/** Sends one separate email per person, so nobody sees another subscriber's address */
export async function sendDaily(readers: Subscriber[], date: string) {
  const write = await dailyEmail(date);
  const transport = connect();
  const results = await Promise.allSettled(readers.map((reader) => transport.sendMail(write(reader))));
  transport.close();
  const failed = results.filter((result) => result.status === "rejected");
  // Reasons only: addresses stay out of the logs
  failed.slice(0, 5).forEach((result) => console.error("Daily email:", (result.reason as { code?: string }).code ?? "failed"));
  return { sent: results.length - failed.length, failed: failed.length };
}
