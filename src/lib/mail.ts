import nodemailer from "nodemailer";
import { baseURL } from "@/app/resources";
import { person } from "@/app/resources/content";
import { kindOf, type Wish } from "@/components/festivals";
import { pictureFor } from "@/components/pictures";
import { headerTitles, longDate } from "./mail-header";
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
// The emails are always light. Gmail may still darken them by itself, but it leaves pictures alone, so the header is a picture.
const page = ({ header, alt, preview, body, footer }: { header: string; alt: string; preview: string; body: string; footer: string }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"></head>
<body style="margin:0;padding:0;background:#F7F1F0;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F1F0;"><tr><td align="center" style="padding:24px 8px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #EAD9DC;border-radius:16px;border-collapse:separate;overflow:hidden;font-family:Helvetica,Arial,sans-serif;">
<tr><td bgcolor="#5A0F1A" style="border-radius:15px 15px 0 0;font-size:20px;line-height:1.3;font-weight:bold;color:#FFFFFF;"><img src="${esc(`${baseURL}/mail-header?v=3&${header}`)}" width="560" alt="${esc(alt)}" style="display:block;width:100%;height:auto;border:0;border-radius:15px 15px 0 0;"></td></tr>
<tr><td style="padding:28px 24px;color:#1F0A0E;">${body}</td></tr>
<tr><td style="padding:20px 24px;border-top:1px solid #EAD9DC;font-size:12px;line-height:1.8;color:#7A3B40;">${footer}</td></tr>
</table></td></tr></table></body></html>`;

const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:#A52E36;">${text}</a>`;
const signature = `<p style="margin:32px 0 0;font-size:15px;line-height:1.6;">Regards,<br><strong>${esc(person.name)}</strong></p>`;
// Older subscribers gave no name. The site owner's own address needs none
const helloText = ({ email, name }: Subscriber) => `Hi ${name || (email === sender().toLowerCase() ? "Arunpranav" : "there")},`;
const hello = (person: Subscriber) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;">${esc(helloText(person))}<br>Greetings!</p>`;

const site = baseURL.replace("https://", "");

/** For someone who fills in the form again. Without this they would wait for an email that never comes */
export async function sendAlready(reader: Subscriber) {
  const leave = `${baseURL}/subscribe/leave?t=${makeToken(reader, "leave")}`;
  const transport = connect();
  try {
    await transport.sendMail({
      from: { name: person.name, address: sender() },
      to: { name: "", address: reader.email },
      subject: "You are already subscribed",
      text: `Hello,\n\nThis address is already on the list for the daily note from ${person.name}. There is nothing more to do. The next note arrives in the morning, India time.\n\nRegards,\n${person.name}\n${baseURL}\n\nUnsubscribe: ${leave}`,
      html: page({
        header: "kind=already",
        alt: headerTitles.already,
        preview: "There is nothing more to do.",
        body: `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Hello,</p><p style="margin:0;font-size:16px;line-height:1.6;">This address is already on the list for my daily note. There is nothing more to do. The next note arrives in the morning, India time.</p>${signature}`,
        footer: `Somebody entered this address at ${link(baseURL, site)}.<br>${link(leave, "Unsubscribe")}`,
      }),
    });
  } finally {
    transport.close();
  }
}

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
<p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#7A3B40;">The link works for two days.</p>${signature}`,
        footer: `If you did not ask for this, ignore this email and you will not hear from me again.<br>${link(baseURL, site)}`,
      }),
    });
  } finally {
    transport.close();
  }
}

const kindHtml = (wish: Wish) => `<div style="margin:0 0 4px;font-size:12px;line-height:1.5;font-weight:bold;color:#A52E36;">${kindOf(wish)}</div>`;
const detailHtml = ([, , detail]: Wish) => (detail ? `<p style="margin:6px 0 0;font-size:14px;line-height:1.6;color:#7A3B40;">${esc(detail)}</p>` : "");
const boxHtml = (wish: Wish) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px;"><tr><td style="padding:14px 16px;background:#FFF6F3;border:1px solid #EAD9DC;border-radius:12px;color:#1F0A0E;">${kindHtml(wish)}<div style="font-size:17px;line-height:1.35;font-weight:bold;">${esc(wish[0])}</div><p style="margin:4px 0 0;font-size:15px;line-height:1.6;">${esc(wish[1])}</p>${detailHtml(wish)}</td></tr></table>`;
const labelHtml = (text: string) => `<div style="margin:0 0 10px;font-size:14px;font-weight:bold;color:#A52E36;">${text}</div>`;

async function dailyEmail(date: string) {
  const { list, quote } = await noteFor(date);
  const [wish, ...others] = list;
  const day = longDate(date)!;
  const [title, message] = wish ?? quote;
  const heading = headerTitles[wish ? "wish" : "quote"];
  const quoteHtml = `<p style="margin:0;padding-left:16px;border-left:3px solid #C73E44;font-size:18px;line-height:1.6;">${wish ? `<strong>${esc(quote[0])}</strong><br>` : ""}${esc(quote[1])}</p>`;
  const content = `${wish ? kindHtml(wish) : ""}<h1 style="margin:0${wish ? " 0 8px" : ""};font-size:22px;line-height:1.3;">${esc(title)}</h1>${wish ? `<p style="margin:0;font-size:16px;line-height:1.6;">${esc(message)}</p>${detailHtml(wish)}` : ""}`;
  const also = others.length ? `${labelHtml("Also today")}${others.map(boxHtml).join("")}<div style="height:14px;"></div>` : "";

  return (reader: Subscriber) => {
    const { email } = reader;
    const token = makeToken(reader, "leave");
    const leave = `${baseURL}/subscribe/leave?t=${token}`;
    return {
      from: { name: person.name, address: sender() },
      to: { name: "", address: email },
      subject: `${title}${others.length ? ` and ${others.length} more` : ""} | Daily note from Arunpranav`,
      // Gives the reader's email program its own Unsubscribe button
      headers: {
        "List-Unsubscribe": `<${baseURL}/api/subscribe/leave?t=${token}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
      text: `${heading}\n${day}\n\n${helloText(reader)}\nGreetings!\n\n${list.map((item) => `${kindOf(item)}: ${item.filter(Boolean).join("\n")}\n\n`).join("")}Quote of the day\n${quote.join("\n")}\n\nRegards,\n${person.name}\n${baseURL}\n\nYou receive this because you subscribed at ${site}.\nUnsubscribe: ${leave}`,
      html: page({
        header: `kind=${wish ? "wish" : "quote"}&date=${date}`,
        alt: `${heading}. ${day}`,
        preview: wish ? message : quote[1],
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;"><tr>
<td valign="middle" style="color:#1F0A0E;">${hello(reader)}${content}</td>
<td width="120" valign="middle" align="right" style="padding-left:12px;"><img src="${baseURL}/images/mail/${pictureFor(wish)}.png" width="108" height="108" alt="" style="display:block;border:0;"></td></tr></table>
${also}${wish ? labelHtml("Quote of the Day") : ""}${quoteHtml}${signature}`,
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
