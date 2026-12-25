import styles from "./BrandMark.module.scss";

/** Compact, forward-slanted AKS monogram, drawn as fine continuous strokes. */
export function BrandMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 68 34" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 27 18 7 24 27M9 20h13" />
        <path d="m32 7-6 20M44 7 29 19l11 8" />
        <path d="M64 7H53l-6 10h14l-6 10H43" />
      </g>
    </svg>
  );
}
