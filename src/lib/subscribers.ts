import { createCipheriv, createDecipheriv, createHmac, hkdfSync, randomBytes } from "crypto";
import { del, list, put } from "@vercel/blob";

// Blob files can be opened by anyone who has their address, so emails are only ever stored encrypted.
// The key comes from ARENA_SECRET: changing that secret makes existing subscribers unreadable.
const FOLDER = "subscribers/";
const PENDING = "subscribe-pending/";
const SENT = "daily-sent/";

/** Gmail is not a bulk mail service, and all emails must go out within one minute */
export const MAX_SUBSCRIBERS = 100;
const MAX_CONFIRMATIONS_A_DAY = 40;
const MAX_PER_ADDRESS_A_DAY = 3;

const key = (use: string) => {
  const secret = process.env.ARENA_SECRET;
  if (!secret) throw new Error("ARENA_SECRET must be set");
  return Buffer.from(hkdfSync("sha256", secret, "", `subscribers:${use}`, 32));
};

function seal(value: object) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key("seal"), iv);
  const text = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), text]).toString("base64url");
}

/** Null when the text was changed, or was made with another secret */
function open(sealed: string) {
  try {
    const bytes = Buffer.from(sealed, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", key("seal"), bytes.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(bytes.subarray(12, 28));
    return JSON.parse(Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString("utf8"));
  } catch {
    return null;
  }
}

const idOf = (email: string) => createHmac("sha256", key("id")).update(email).digest("hex").slice(0, 32);

/** One plain address in lower case, or null */
export function cleanEmail(input: unknown) {
  const email = typeof input === "string" ? input.trim().toLowerCase() : "";
  return email.length <= 254 && /^[a-z0-9._%+'-]{1,64}@([a-z0-9-]+\.)+[a-z]{2,}$/.test(email) ? email : null;
}

/** A name as people write it: letters, spaces and . \' - only. Empty when nothing usable was given. */
export const cleanName = (input: unknown) =>
  typeof input === "string" ? input.slice(0, 200).replace(/[^\p{L}\p{M} .'’-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 40).trim() : "";

export type Subscriber = { email: string; name: string };
const toSubscriber = (value: { email?: unknown; name?: unknown } | null): Subscriber | null => {
  const email = cleanEmail(value?.email);
  return email ? { email, name: cleanName(value?.name) } : null;
};

type Action = "confirm" | "leave";
const DAY = 86_400_000;

/** Secret link text for one address and one action. Confirm links last two days, leave links never end. */
export const makeToken = (person: Subscriber, action: Action) =>
  seal({ ...(action === "confirm" ? person : { email: person.email }), action, ...(action === "confirm" ? { until: Date.now() + 2 * DAY } : {}) });

export function readToken(token: unknown, action: Action): Subscriber | null {
  const value = typeof token === "string" && token.length < 1000 ? open(token) : null;
  if (value?.action !== action || (value.until && value.until < Date.now())) return null;
  return toSubscriber(value);
}

async function files(prefix: string) {
  const found = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor });
    found.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return found;
}

const save = (name: string) => put(name, "1", { access: "public", contentType: "text/plain" });

/** Newest first. `since` is the moment the person confirmed */
export async function listSubscribers(): Promise<(Subscriber & { since: string })[]> {
  const people = (await files(FOLDER)).flatMap(({ pathname, uploadedAt }) => {
    const person = toSubscriber(open(pathname.split("~")[1]?.replace(/\.txt$/, "") ?? ""));
    return person ? [{ ...person, since: new Date(uploadedAt).toISOString() }] : [];
  });
  return [...new Map(people.map((person) => [person.email, person])).values()].sort((a, b) => b.since.localeCompare(a.since));
}

/** The date (YYYY-MM-DD) of the last daily send, or null */
export async function lastDay() {
  const dates = (await files(SENT)).map(({ pathname }) => pathname.slice(SENT.length, SENT.length + 10));
  return dates.sort().at(-1) ?? null;
}

/** "full" when there is no room. Adding the same address twice changes nothing. */
export async function addSubscriber({ email, name }: Subscriber): Promise<"added" | "full"> {
  const all = await files(FOLDER);
  if (all.some((file) => file.pathname.startsWith(`${FOLDER}${idOf(email)}~`))) return "added";
  if (all.length >= MAX_SUBSCRIBERS) return "full";
  await save(`${FOLDER}${idOf(email)}~${seal({ email, name })}.txt`);
  return "added";
}

/** False when the address was not on the list */
export async function removeSubscriber(email: string) {
  const mine = await files(`${FOLDER}${idOf(email)}~`);
  if (mine.length) await del(mine.map((file) => file.url));
  return mine.length > 0;
}

/**
 * Whether an answer to the form may go out now. Each address gets a few a day at most,
 * so the form cannot be used to flood somebody's inbox. `subscribed` people get a short "you are on the list".
 */
export async function reserveConfirmation(email: string, date: string) {
  const [today, subscribers] = await Promise.all([files(`${PENDING}${date}/`), files(FOLDER)]);
  const subscribed = subscribers.some((file) => file.pathname.startsWith(`${FOLDER}${idOf(email)}~`));
  const before = today.filter((file) => file.pathname.startsWith(`${PENDING}${date}/${idOf(email)}`)).length;
  if (before >= MAX_PER_ADDRESS_A_DAY) return { state: "enough" as const };
  if ((!subscribed && subscribers.length >= MAX_SUBSCRIBERS) || today.length >= MAX_CONFIRMATIONS_A_DAY) return { state: "full" as const };
  const { url } = await save(`${PENDING}${date}/${idOf(email)}-${before + 1}.txt`);
  return { state: "send" as const, subscribed, cancel: () => del(url).catch(() => {}) };
}

/** False if this day's email already went out, so nobody gets it twice */
export async function startDay(date: string) {
  const name = `${SENT}${date}.txt`;
  const [sent, pending] = await Promise.all([files(SENT), files(PENDING)]);
  if (sent.some((file) => file.pathname === name)) return false;
  await save(name); // Fails if another run created it a moment ago
  const old = [...sent, ...pending.filter((file) => !file.pathname.startsWith(`${PENDING}${date}/`))];
  if (old.length) await del(old.map((file) => file.url)).catch(() => {});
  return true;
}
