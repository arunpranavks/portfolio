import type { CSSProperties } from "react";
import { brands } from "./Skills";
import s from "./HeroScene.module.scss";

/** In working order. Phones show the first four; wide screens have room for all six. */
const stops = [
  { name: "Cloud", tools: ["AWS", "Linux", "Docker", "Kubernetes"] },
  { name: "Delivery", tools: ["GitHub", "Jenkins", "Terraform", "Argo CD"] },
  { name: "Monitoring", tools: ["Prometheus", "Grafana"] },
  { name: "Security", tools: ["SentinelOne", "ManageEngine Endpoint Central", "Snyk", "Trivy"] },
  { name: "Automation", tools: ["Ansible", "Bash", "Python"] },
  { name: "Applications", tools: ["Django", "React", "PostgreSQL"] },
];

const top = 50;

/**
 * Straight rows joined by half circles, with stops at the given x positions in each row.
 * Returns the path and, for each stop, its position and how far along the road it sits (0 to 1).
 */
function build(start: number, end: number, radius: number, rows: number[][]) {
  // The curves reach the edges of the 480-wide drawing, less half the pipe
  const left = radius + 18;
  const right = 480 - left;
  let d = `M${start} ${top}`;
  let length = 0;
  const spots: { x: number; y: number; distance: number }[] = [];
  rows.forEach((stops, row) => {
    const last = row === rows.length - 1;
    const forward = row % 2 === 0;
    const y = top + row * radius * 2;
    const from = row === 0 ? start : forward ? left : right;
    const to = last ? end : forward ? right : left;
    for (const x of stops) spots.push({ x, y, distance: length + Math.abs(x - from) });
    d += `H${to}`;
    length += Math.abs(to - from);
    if (last) return;
    d += `a${radius} ${radius} 0 0 ${forward ? 1 : 0} 0 ${radius * 2}`;
    length += Math.PI * radius;
  });
  return { d, spots: spots.map(({ x, y, distance }) => ({ x, y, at: Number((distance / length).toFixed(4)) })) };
}

/** Phones and small laptops */
const tall = build(40, 40, 62, [[240], [240], [240], [240]]);
/** Wide screens: the last row runs under the text to the left edge */
const wide = build(40, -535, 88, [[240], [240], [240], [240, -40, -320]]);

function Track({ id, d, bottom, className }: { id: string; d: string; bottom: number; className: string }) {
  return (
    <svg className={`${s.track} ${className}`} viewBox="0 0 480 640" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-colour`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={bottom}>
          <stop offset="0" stopColor="#C4B5FD" />
          <stop offset="0.5" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <filter id={`${id}-soft`} filterUnits="userSpaceOnUse" x="-640" y="-40" width="1200" height="760"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path className={s.shadow} d={d} transform="translate(0 12)" filter={`url(#${id}-soft)`} />
        <path className={s.pipeEdge} d={d} />
        <path className={s.pipe} d={d} />
        <path className={s.liquid} d={d} stroke={`url(#${id}-colour)`} pathLength={1} />
        <path className={s.sheen} d={d} />
      </g>
    </svg>
  );
}

export function HeroScene() {
  return (
    <div className={s.scene} role="img" aria-label={`How I work, in order: ${stops.map(({ name }) => name).join(", ")}, with the main tools for each`}>
      <Track id="hero-tall" d={tall.d} bottom={tall.spots[3].y} className={s.tall} />
      <Track id="hero-wide" d={wide.d} bottom={wide.spots[3].y} className={s.wide} />
      {stops.map(({ name, tools }, n) => {
        const w = wide.spots[n];
        const t = tall.spots[n] ?? w;
        return (
          <div
            key={name}
            className={tall.spots[n] ? s.stop : `${s.stop} ${s.wideOnly}`}
            style={{ "--tx": t.x, "--ty": t.y, "--ta": t.at, "--wx": w.x, "--wy": w.y, "--wa": w.at } as CSSProperties}
          >
            {/* Rows that run to the left list their tools in that direction too */}
            <div className={n % 2 || n > 3 ? `${s.capsule} ${s.reverse}` : s.capsule}>
              {tools.map((tool, i) => {
                const [Icon, color] = brands[tool];
                return <span key={tool} style={{ color, "--i": i } as CSSProperties}><Icon /></span>;
              })}
            </div>
            <span className={s.name}>{name}</span>
          </div>
        );
      })}
    </div>
  );
}
