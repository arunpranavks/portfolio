import { listPhotos } from "@/lib/arena";
import styles from "./Gallery.module.scss";

const tones = ["pink", "blue", "orange", "teal", "violet", "rose"];

export default async function Achievements() {
  // If storage is unavailable, the rest of the gallery still renders
  const photos = await listPhotos().catch(() => []);
  if (!photos.length) return null;
  return (
    <section style={{ width: "100%" }}>
      <h2>Achievements</h2>
      <div className={styles.photos}>
        {photos.map((p, i) => (
          <figure key={p.url} data-tone={tones[i % tones.length]} className={`${styles.gridItem} vivid vivid-lift vivid-reveal`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- photo from Blob storage, already lazy */}
            <img src={p.url} alt={p.title} loading="lazy" decoding="async" />
            <figcaption>{p.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
