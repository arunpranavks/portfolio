import nodemailer from "nodemailer";
import { baseURL } from "@/app/resources";
import { person } from "@/app/resources/content";
import { noteFor } from "./today";
import { makeToken } from "./subscribers";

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

// Email programs ignore most modern CSS, so this uses tables and inline styles
const page = (preview: string, body: string, footer: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#F7F1F0;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F1F0;"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #EAD9DC;border-radius:16px;overflow:hidden;font-family:Helvetica,Arial,sans-serif;color:#351016;">
<tr><td bgcolor="#5E1620" style="padding:24px 32px;background:#5E1620;background-image:linear-gradient(120deg,#351016,#A52E36);">
<div style="font-size:18px;font-weight:bold;letter-spacing:1px;color:#FFFFFF;">${esc(person.name)}</div>
<div style="padding-top:4px;font-size:13px;color:#FFD9CF;">${esc(person.role)}</div></td></tr>
<tr><td style="padding:32px;">${body}</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #EAD9DC;font-size:12px;line-height:1.6;color:#7A3B40;">${footer}</td></tr>
</table></td></tr></table></body></html>`;

const label = (text: string) => `<div style="font-size:12px;font-weight:bold;letter-spacing:1px;color:#A52E36;">${text}</div>`;
const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:#A52E36;">${text}</a>`;
const site = baseURL.replace("https://", "");

export async function sendConfirmation(email: string) {
  const url = `${baseURL}/subscribe/confirm?t=${makeToken(email, "confirm")}`;
  const transport = connect();
  try {
    await transport.sendMail({
      from: { name: person.name, address: sender() },
      to: { name: "", address: email },
      subject: "Please confirm your subscription",
      text: `Hello,\n\nThank you for your interest in the daily note from ${person.name}: a short wish or quote each morning.\n\nPlease confirm your email address:\n${url}\n\nThe link works for two days. If you did not ask for this, ignore this email and you will not hear from us again.\n\nRegards,\n${person.name}\n${baseURL}`,
      html: page(
        "One tap to confirm your email address.",
        `<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;">Please confirm your subscription</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.6;">Thank you for your interest in my daily note: a short wish or quote each morning. Please confirm that this is your email address.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#A52E36" style="border-radius:24px;"><a href="${esc(url)}" style="display:inline-block;padding:14px 28px;font-size:16px;font-weight:bold;color:#FFFFFF;text-decoration:none;">Confirm subscription</a></td></tr></table>
<p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#7A3B40;">The link works for two days.</p>`,
        `If you did not ask for this, ignore this email and you will not hear from me again.<br>${link(baseURL, site)}`,
      ),
    });
  } finally {
    transport.close();
  }
}

async function dailyEmail(date: string) {
  const { wish, quote } = await noteFor(date);
  const day = new Intl.DateTimeFormat("en-IN", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
  const [title, message] = wish ?? quote;
  const quoteHtml = `${label("QUOTE OF THE DAY")}
<p style="margin:10px 0 0;padding-left:16px;border-left:3px solid #C73E44;font-size:18px;line-height:1.6;">${esc(quote[1])}</p>`;

  return (email: string) => {
    const token = makeToken(email, "leave");
    const leave = `${baseURL}/subscribe/leave?t=${token}`;
    return {
      from: { name: person.name, address: sender() },
      to: { name: "", address: email },
      subject: `${title} | Daily note from ${person.name}`,
      // Gives the reader's email program its own Unsubscribe button
      headers: {
        "List-Unsubscribe": `<${baseURL}/api/subscribe/leave?t=${token}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
      text: `${day}\n\n${wish ? `${title}\n${message}\n\n` : ""}Quote of the day\n${quote[1]}\n\nRegards,\n${person.name}\n${person.role}\n${baseURL}\n\nYou receive this because you subscribed at ${site}.\nUnsubscribe: ${leave}`,
      html: page(
        wish ? message : quote[1],
        `<p style="margin:0 0 20px;font-size:14px;color:#7A3B40;">${day}</p>
${wish ? `<h1 style="margin:0 0 10px;font-size:24px;line-height:1.3;">${esc(title)}</h1><p style="margin:0 0 28px;font-size:16px;line-height:1.6;">${esc(message)}</p>` : ""}${quoteHtml}
<p style="margin:32px 0 0;font-size:15px;line-height:1.6;">Regards,<br><strong>${esc(person.name)}</strong><br><span style="color:#7A3B40;">${esc(person.role)}</span></p>`,
        `You receive this because you subscribed at ${link(baseURL, site)}.<br>${link(leave, "Unsubscribe")}`,
      ),
    };
  };
}

/** Sends one separate email per person, so nobody sees another subscriber's address */
export async function sendDaily(emails: string[], date: string) {
  const write = await dailyEmail(date);
  const transport = connect();
  const results = await Promise.allSettled(emails.map((email) => transport.sendMail(write(email))));
  transport.close();
  const failed = results.filter((result) => result.status === "rejected");
  // Reasons only: addresses stay out of the logs
  failed.slice(0, 5).forEach((result) => console.error("Daily email:", (result.reason as { code?: string }).code ?? "failed"));
  return { sent: results.length - failed.length, failed: failed.length };
}
