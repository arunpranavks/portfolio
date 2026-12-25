import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/arena";
import { MAX_TITLE, addPhoto, defaultItems, deletePhoto, listItems, saveSettings } from "@/lib/gallery";

export const dynamic = "force-dynamic";
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const clean = (title: unknown) => (typeof title === "string" ? title.trim().slice(0, MAX_TITLE) : "");

const refresh = () => ["/gallery", "/sitemap.xml"].forEach((path) => revalidatePath(path));

// Signed-in admins only, and a readable message when storage fails
const admin = (action: (request: Request) => Promise<Response>) => async (request: Request) => {
  if (!(await isAdmin())) return fail("Your sign-in ended. Sign in again.", 401);
  try {
    return await action(request);
  } catch (error) {
    console.error(error);
    return fail("Photo storage did not respond. Nothing was changed. Try again.", 502);
  }
};

export const GET = admin(async () => {
  try {
    return NextResponse.json({ items: await listItems(), storage: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ items: defaultItems(), storage: false });
  }
});

export const POST = admin(async (request) => {
  const form = await request.formData();
  const file = form.get("file");
  const title = clean(form.get("title"));
  const [width, height] = [Number(form.get("width")), Number(form.get("height"))];
  if (!(file instanceof File) || !title) return fail("Photo and name are required", 400);
  if (![width, height].every((n) => Number.isInteger(n) && n > 0 && n <= 4000)) return fail("Photo size is missing", 400);
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.length > 4_000_000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return fail("JPEG under 4 MB only", 400);
  const item = await addPhoto(bytes, title, width, height);
  refresh();
  return NextResponse.json({ item });
});

export const PUT = admin(async (request) => {
  const { items } = await request.json().catch(() => ({}));
  if (!Array.isArray(items)) return fail("Nothing to save", 400);
  const known = new Set((await listItems()).map((item) => item.id));
  const settings = items
    .filter((item) => known.delete(item?.id)) // Real photos only, each one once
    .map((item) => ({ id: item.id as string, title: clean(item.title), hidden: item.hidden === true, deleted: item.deleted === true }));
  if (settings.some((item) => !item.title)) return fail("Every photo needs a name", 400);
  await saveSettings(settings);
  refresh();
  return NextResponse.json({ ok: true });
});

export const DELETE = admin(async (request) => {
  const { id } = await request.json().catch(() => ({}));
  const items = await listItems();
  const item = items.find((p) => p.id === id);
  if (!item) return fail("Photo not found", 404);
  await deletePhoto(item, items);
  refresh();
  return NextResponse.json({ ok: true });
});
