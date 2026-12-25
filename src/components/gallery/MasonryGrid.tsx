"use client";

import Masonry from "react-masonry-css";
import { SmartImage } from "@/once-ui/components";
import styles from "./Gallery.module.scss";
import { gallery } from "@/app/resources/content";

const tones = ["violet", "teal", "rose", "blue", "orange", "pink"];

export default function MasonryGrid() {
  const breakpointColumnsObj = {
    default: 2,
    720: 1,
  };

  return (
    <Masonry
      breakpointCols={breakpointColumnsObj}
      className={styles.masonryGrid}
      columnClassName={styles.masonryGridColumn}
    >
      {gallery.images.map((image, index) => (
        <figure key={image.src} data-tone={tones[index % tones.length]} className={`${styles.gridItem} vivid vivid-lift vivid-reveal`}>
          <SmartImage
            priority={index < 2}
            sizes="(max-width: 560px) 100vw, 50vw"
            radius="m"
            aspectRatio={image.orientation === "horizontal" ? "16 / 9" : "3 / 4"}
            src={image.src}
            alt={image.alt}
          />
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
    </Masonry>
  );
}
