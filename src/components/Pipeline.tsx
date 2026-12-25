import { HiCodeBracket, HiCube, HiRocketLaunch, HiShieldCheck } from "react-icons/hi2";
import styles from "./Pipeline.module.scss";

const stages = [
  { label: "Commit", Icon: HiCodeBracket },
  { label: "Build", Icon: HiCube },
  { label: "Security scan", Icon: HiShieldCheck },
  { label: "Deploy", Icon: HiRocketLaunch },
];

export const Pipeline = () => (
  <ol className={styles.pipeline} aria-label="How I ship: every change is scanned before it is deployed">
    {stages.map(({ label, Icon }, index) => (
      <li key={label} className={styles.stage} style={{ "--i": index } as React.CSSProperties}>
        <span className={styles.icon}>
          <Icon aria-hidden="true" />
        </span>
        <span>{label}</span>
      </li>
    ))}
  </ol>
);
