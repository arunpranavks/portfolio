import { listPhotos } from "@/lib/arena";

export default async function Achievements() {
  // If storage is unavailable, the rest of the gallery still renders
  const photos = await listPhotos().catch(() => []);
  if (!photos.length) return null;
  return (
    <section style={{ width: "100%", padding: 8 }}>
      <h2>Achievements</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16, marginTop: 16 }}>
        {photos.map((p) => (
          <figure key={p.url} style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- photo from Blob storage, already lazy */}
            <img src={p.url} alt={p.title} loading="lazy" decoding="async" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 12 }} />
            <figcaption>{p.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
