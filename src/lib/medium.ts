import { social } from "@/app/resources/content";

// Medium's public feed: the ten newest stories. MEDIUM_FEED is only for tests
const profile = social.find((item) => item.name === "Medium")?.link ?? "";
const FEED = process.env.MEDIUM_FEED ?? profile.replace("medium.com/", "medium.com/feed/");

export type MediumPost = { title: string; link: string; publishedAt: string; image?: string };

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#39": "'" };
const field = (item: string, name: string) => {
  const raw = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1].trim() ?? "";
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  return cdata ? cdata[1].trim() : raw.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, name) => entities[name]);
};

/** A clean https address on Medium (or a subdomain of it), or null */
function mediumUrl(text: string) {
  try {
    const url = new URL(text);
    return url.protocol === "https:" && /(^|\.)medium\.com$/.test(url.hostname) ? url.origin + url.pathname : null;
  } catch {
    return null;
  }
}

function toPost(item: string): MediumPost | null {
  const title = field(item, "title");
  const link = mediumUrl(field(item, "link"));
  const date = new Date(field(item, "pubDate"));
  if (!title || !link || Number.isNaN(+date)) return null;
  // The first real picture. Medium also adds an invisible one that counts views
  const image = [...field(item, "content:encoded").matchAll(/<img[^>]+src="([^"]+)"/g)].map((match) => mediumUrl(match[1])).find((src) => src && !src.includes("/_/stat"));
  return { title, link, publishedAt: date.toISOString().slice(0, 10), ...(image ? { image } : {}) };
}

/** Never throws: when Medium does not answer, the site shows its own posts only */
export async function mediumPosts(): Promise<MediumPost[]> {
  if (!FEED) return [];
  try {
    const res = await fetch(FEED, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Medium returned ${res.status}`);
    return (await res.text()).split("<item>").slice(1).map(toPost).filter((post) => post !== null);
  } catch (error) {
    console.error("Medium:", error);
    return [];
  }
}

/** The same story can be on both sites. Only letters and numbers count when comparing titles */
export const sameTitle = (a: string, b: string) => {
  const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return plain(a) === plain(b);
};
