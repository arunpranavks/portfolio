import type { CSSProperties, ReactNode, Ref } from "react";
import { PiHeartBold, PiHeartFill, PiTrophyFill } from "react-icons/pi";
import styles from "./play.module.scss";

export type GameProps = { onScore: (points: number) => void };

export function Steps({ total, done }: { total: number; done: number }) {
  return (
    <span className={styles.steps} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <i key={i} data-done={i < done} data-now={i === done} />
      ))}
    </span>
  );
}

export function Hearts({ left, total }: { left: number; total: number }) {
  return (
    <span className={styles.hearts} role="img" aria-label={`${left} of ${total} lives left`}>
      {Array.from({ length: total }, (_, i) => (i < left ? <PiHeartFill key={i} /> : <PiHeartBold key={i} data-lost />))}
    </span>
  );
}

/** End screen, with a short burst of confetti */
export function Finish({ title, text, points, max, onAgain, focusRef }: { title: string; text: string; points: number; max: number; onAgain: () => void; focusRef: Ref<HTMLParagraphElement> }) {
  return (
    <div className={styles.finish}>
      <span className={styles.confetti} aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</span>
      <span className={styles.trophy} aria-hidden="true"><PiTrophyFill /></span>
      <p className={styles.finishTitle} ref={focusRef} tabIndex={-1}>{title}</p>
      <p className={styles.points}><strong>{points}</strong> of {max} points</p>
      <p>{text}</p>
      <button type="button" className={`${styles.next} to-white`} onClick={onAgain}>Play again</button>
    </div>
  );
}

export function Feedback({ good, children }: { good?: boolean; children?: ReactNode }) {
  return <p className={styles.feedback} role="status" data-good={good}>{children}</p>;
}

/** Moves on by itself when its bar is full. A tap skips the wait, and pointing at the explanation pauses it. */
export function AutoNext({ seconds, onNext, children }: { seconds: number; onNext: () => void; children: ReactNode }) {
  return (
    <button type="button" className={`${styles.next} ${styles.auto} to-white`} style={{ "--wait": `${seconds}s` } as CSSProperties} onClick={onNext} onAnimationEnd={onNext}>
      <span>{children}</span>
    </button>
  );
}
