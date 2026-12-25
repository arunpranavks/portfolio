import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { del, put } from "@vercel/blob";
import { PREFIX, isAdmin, listPhotos } from "@/lib/arena";

export const dynamic = "force-dynamic";
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function GET() {
  if (!(await isAdmin())) return fail("Sign in first", 401);
  return NextResponse.json(await listPhotos());
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return fail("Sign in first", 401);
  const form = await request.formData();
  const file = form.get("file");
  const title = String(form.get("title") ?? "").trim().slice(0, 80);
  if (!(file instanceof File) || !title) return fail("Photo and title are required", 400);
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.length > 4_000_000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return fail("JPEG under 4 MB only", 400);
  const name = `${PREFIX}${Date.now()}~${Buffer.from(title).toString("base64url")}.jpg`;
  await put(name, bytes, { access: "public", contentType: "image/jpeg" });
  revalidatePath("/gallery");
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) return fail("Sign in first", 401);
  const { url } = await request.json();
  const photo = (await listPhotos()).find((p) => p.url === url);
  if (!photo) return fail("Photo not found", 404);
  await del(photo.url);
  revalidatePath("/gallery");
  return NextResponse.json({ ok: true });
}
