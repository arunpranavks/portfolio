import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { Arrows } from "@/components/Arrows";
import { headerTitles, isHeader, longDate } from "@/lib/mail-header";

const font = (name: string) => readFile(join(process.cwd(), "src/app/og/fonts", name));

/** The red band on top of every email. A picture, because Gmail recolours everything else in dark mode. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const kind = params.get("kind");
  const date = params.get("date");
  // Fixed titles only, so nobody can make a picture with their own words on it
  if (!isHeader(kind) || (date !== null && !longDate(date))) return new Response("Not found", { status: 404 });
  const [bold, medium] = await Promise.all([font("Geist-Bold.ttf"), font("Geist-Medium.ttf")]);

  const picture = new ImageResponse(
    <div
      style={{
        position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "0 64px", fontFamily: "Geist", color: "#FFFFFF",
        backgroundColor: "#5A0F1A", backgroundImage: "linear-gradient(105deg, #4A0C16 0%, #6E1520 60%, #7E1A26 100%)",
      }}
    >
      <Arrows style={{ position: "absolute", right: 0, top: 0 }} />
      <div style={{ display: "flex", fontSize: 56, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{headerTitles[kind]}</div>
      {date && <div style={{ display: "flex", marginTop: 12, fontSize: 36, color: "#FFE1DA" }}>{longDate(date)}</div>}
    </div>,
    {
      width: 1120,
      height: 230,
      fonts: [
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist", data: medium, weight: 400, style: "normal" },
      ],
    },
  );
  const jpeg = await sharp(Buffer.from(await picture.arrayBuffer())).jpeg({ quality: 90, chromaSubsampling: "4:4:4" }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=31536000" },
  });
}
