"use client";

import Masonry from "react-masonry-css";
import type { GalleryItem } from "@/lib/gallery";
import styles from "./Gallery.module.scss";

export default function MasonryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <Masonry
      breakpointCols={{ default: 3, 1000: 2, 600: 1 }}
      className={styles.masonryGrid}
      columnClassName={styles.masonryGridColumn}
    >
      {items.map((item, index) => (
        <figure key={item.id} className={`${styles.gridItem} vivid vivid-lift vivid-reveal`}>
          {/* The whole photo at its own shape, never cropped */}
          {/* eslint-disable-next-line @next/next/no-img-element -- images are served as they are */}
          <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
          <figcaption>{item.title}</figcaption>
        </figure>
      ))}
    </Masonry>
  );
}
