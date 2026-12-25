import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { baseURL } from "@/app/resources";
import { person } from "@/app/resources/content";

const read = (...path: string[]) => readFile(join(process.cwd(), ...path));

/** Link preview picture. "Title | Subtitle" becomes a headline with a smaller line below it. */
export async function GET(request: Request) {
  const text = (new URL(request.url).searchParams.get("title") || person.name).slice(0, 110);
  const [title, subtitle = person.role] = text.split(" | ");
  const [bold, medium, portrait] = await Promise.all([
    read("src/app/og/fonts/Geist-Bold.ttf"),
    read("src/app/og/fonts/Geist-Medium.ttf"),
    read("public/images/arunpranav-ks.jpeg"),
  ]);

  const picture = new ImageResponse(
    <div
      style={{
        position: "relative", display: "flex", width: "100%", height: "100%", padding: 64, fontFamily: "Geist", color: "#FFF6F3",
        backgroundColor: "#2A0A10",
        backgroundImage:
          "radial-gradient(circle at 88% 8%, rgba(255,128,106,0.85), rgba(255,128,106,0) 48%), radial-gradient(circle at 60% 110%, rgba(199,62,68,0.8), rgba(199,62,68,0) 52%), linear-gradient(120deg, #1A060A 0%, #4A131B 55%, #8A222B 100%)",
      }}
    >
      {/* Gloss: soft diagonal light and a bright top edge */}
      <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(115deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.02) 34%, rgba(255,255,255,0) 35%, rgba(255,255,255,0) 62%, rgba(255,255,255,0.09) 63%, rgba(255,255,255,0) 82%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 3, display: "flex", backgroundImage: "linear-gradient(90deg, rgba(255,229,222,0), rgba(255,229,222,0.9), rgba(255,229,222,0))" }} />

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 660, height: "100%" }}>
        <svg width="130" height="78" viewBox="0 0 100 60">
          <path d="M18 3h64l15 27-15 27H18L3 30z" fill="rgba(255,255,255,0.14)" stroke="rgba(255,229,222,0.75)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 43V27l9-9 9 9v16M19 34h18M46 10v40M61 10 48 30l13 20M83 20H73l-5 5v1l4 4h7l4 4v2l-5 5H67" fill="none" stroke="#FFF" strokeWidth="6" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: title.length > 44 ? 54 : title.length > 26 ? 62 : 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.035em" }}>{title}</div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 34, lineHeight: 1.3, color: "#FFC9BA" }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#FFE5DE" }}>{baseURL.replace("https://", "")}</div>
      </div>

      <div style={{ position: "absolute", right: 64, top: 85, display: "flex", padding: 14, borderRadius: 52, border: "2px solid rgba(255,229,222,0.55)", backgroundImage: "linear-gradient(145deg, rgba(255,255,255,0.38), rgba(255,255,255,0.06))", boxShadow: "0 30px 70px rgba(20,6,10,0.55)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not work inside ImageResponse */}
        <img alt="" src={`data:image/jpeg;base64,${portrait.toString("base64")}`} width={352} height={428} style={{ objectFit: "cover", borderRadius: 40 }} />
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist", data: medium, weight: 400, style: "normal" },
      ],
    },
  );
  // WhatsApp skips large pictures. JPEG is about a tenth of the PNG size
  const jpeg = await sharp(Buffer.from(await picture.arrayBuffer())).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=31536000" },
  });
}
