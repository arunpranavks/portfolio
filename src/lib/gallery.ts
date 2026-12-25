import { del, list, put } from "@vercel/blob";
import { gallery, person } from "@/app/resources/content";

const PHOTOS = "achievements/";
const SETTINGS = "gallery-settings/";
export const MAX_TITLE = 80;

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  alt: string;
  hidden: boolean;
  /** Default photos only: their file is part of the site, so deleting takes them off the gallery */
  deleted: boolean;
  uploaded: boolean;
  width?: number;
  height?: number;
};
type Setting = Pick<GalleryItem, "id" | "title" | "hidden" | "deleted">;

// Image search reads the alt text, so each one names whose site the photo is from
const withName = (text: string) => (/arunpranav/i.test(text) ? text : `${text} | ${person.name}`);

const slug = (text: string) => {
  const words = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  return words.includes("arunpranav") ? words : `arunpranav-ks${words && `-${words}`}`;
};

export const defaultItems = (): GalleryItem[] =>
  gallery.images.map(({ src, alt, caption, width, height }) => ({
    id: src, src, alt: withName(alt), title: caption, width, height, hidden: false, deleted: false, uploaded: false,
  }));

// File name: achievements/<time>~<title in base64url>~<width>x<height>/<readable name>.jpg (older files stop after the title)
function fromBlob({ url, pathname }: { url: string; pathname: string }): GalleryItem {
  const [, encoded = "", size = ""] = pathname.slice(PHOTOS.length).split(".")[0].split("~");
  const title = Buffer.from(encoded, "base64url").toString("utf8");
  const [width, height] = size.split("/")[0].split("x").map(Number);
  return { id: pathname, src: url, title, alt: withName(title), hidden: false, deleted: false, uploaded: true, ...(width && height ? { width, height } : {}) };
}

/** Every photo in display order, hidden and deleted default ones included. Throws when storage cannot be read. */
export async function listItems(): Promise<GalleryItem[]> {
  // Only its own folders: the same storage also holds other things
  const pages = await Promise.all([PHOTOS, SETTINGS].map((prefix) => list({ prefix })));
  const newestFirst = pages.flatMap((page) => page.blobs).sort((a, b) => b.pathname.localeCompare(a.pathname));
  const uploads = newestFirst.filter((b) => b.pathname.startsWith(PHOTOS)).map(fromBlob);

  let settings: Setting[] = [];
  const latest = newestFirst.find((b) => b.pathname.startsWith(SETTINGS));
  if (latest) {
    // Each save is a new file, so a cached copy is never out of date
    const res = await fetch(latest.url, { cache: "force-cache" });
    if (!res.ok) throw new Error("Gallery settings could not be read");
    settings = await res.json();
  }

  const saved = new Map(settings.map((s, position) => [s.id, { ...s, position }]));
  const place = (item: GalleryItem) => saved.get(item.id)?.position ?? (item.uploaded ? -1 : Infinity);
  return [...uploads, ...defaultItems()]
    .map((item) => {
      const s = saved.get(item.id);
      if (!s) return item;
      return { ...item, title: s.title, hidden: s.hidden, deleted: !item.uploaded && s.deleted === true, alt: item.uploaded ? withName(s.title) : item.alt };
    })
    // New uploads go first; the sort keeps the original order for equal places
    .sort((a, b) => (place(a) === place(b) ? 0 : place(a) - place(b)));
}

export async function saveSettings(settings: Setting[]) {
  await put(`${SETTINGS}${Date.now()}.json`, JSON.stringify(settings), { access: "public", contentType: "application/json" });
  // Keep the previous save too, in case a page is reading it right now
  const { blobs } = await list({ prefix: SETTINGS });
  const old = blobs.sort((a, b) => b.pathname.localeCompare(a.pathname)).slice(2).map((b) => b.url);
  if (old.length) await del(old).catch(() => {});
}

export async function addPhoto(bytes: Buffer, title: string, width: number, height: number) {
  const name = `${PHOTOS}${Date.now()}~${Buffer.from(title).toString("base64url")}~${width}x${height}/${slug(title)}.jpg`;
  return fromBlob(await put(name, bytes, { access: "public", contentType: "image/jpeg" }));
}

/** Uploads are removed for good. Default photos are marked, so they can be brought back. */
export async function deletePhoto(item: GalleryItem, all: GalleryItem[]) {
  if (item.uploaded) return del(item.src);
  await saveSettings(all.map(({ id, title, hidden, deleted }) => ({ id, title, hidden, deleted: deleted || id === item.id })));
}
