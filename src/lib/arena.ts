import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { list } from "@vercel/blob";

export const COOKIE = "arena_session";
export const PREFIX = "achievements/";
export const MAX_AGE = 60 * 60 * 2;

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

const sign = (expires: string) => {
  const { ARENA_SECRET: secret, ARENA_PASSWORD: password } = process.env;
  if (!secret || !password) throw new Error("ARENA_SECRET and ARENA_PASSWORD must be set");
  return createHmac("sha256", secret).update(`${expires}.${password}`).digest("hex");
};

export const checkPassword = (input: string) =>
  !!process.env.ARENA_PASSWORD && same(input, process.env.ARENA_PASSWORD);

export const createSession = () => {
  const expires = String(Date.now() + MAX_AGE * 1000);
  return `${expires}.${sign(expires)}`;
};

export async function isAdmin() {
  const [expires, mac] = (await cookies()).get(COOKIE)?.value.split(".") ?? [];
  return !!mac && Number(expires) > Date.now() && same(mac, sign(expires));
}

export async function listPhotos() {
  const { blobs } = await list({ prefix: PREFIX });
  return blobs
    .sort((a, b) => b.pathname.localeCompare(a.pathname))
    .map(({ url, pathname }) => {
      const encoded = pathname.slice(PREFIX.length).split(/[.]/)[0].split("~")[1] ?? "";
      return { url, title: Buffer.from(encoded, "base64url").toString("utf8") };
    });
}
