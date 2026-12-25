import type { CSSProperties } from "react";

/** Folded maroon arrows: a light upper arm, a deeper lower arm, then two that fade out. Used in the emails and on the subscription pages */
export const Arrows = ({ style }: { style?: CSSProperties }) => (
  <svg width="360" height="230" viewBox="0 0 360 230" style={style} aria-hidden="true">
    <defs>
      <linearGradient id="down" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9959A" stopOpacity="0.75" /><stop offset="1" stopColor="#B23A46" stopOpacity="0.35" /></linearGradient>
      <linearGradient id="up" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#B23A46" stopOpacity="0" /><stop offset="1" stopColor="#B23A46" stopOpacity="0.45" /></linearGradient>
    </defs>
    <path d="M20 0H112L204 115H112Z" fill="#F0A3A3" />
    <path d="M112 115H204L112 230H20Z" fill="#C4505A" />
    <path d="M132 30H200L268 115H222L154 30Z" fill="url(#down)" />
    <path d="M222 115H268L176 230H130Z" fill="url(#up)" />
    <path d="M212 0H262L354 115H304Z" fill="url(#down)" opacity="0.6" />
    <path d="M304 115H354L262 230H212Z" fill="url(#up)" opacity="0.7" />
  </svg>
);
