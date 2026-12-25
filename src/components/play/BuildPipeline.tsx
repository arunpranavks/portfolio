"use client";

import { type CSSProperties, useState } from "react";
import { PiGitCommitBold, PiHammerFill, PiPulseBold, PiRocketLaunchFill, PiShieldCheckFill, PiTestTubeFill } from "react-icons/pi";
import { Feedback, Finish, type GameProps } from "./GameFrame";
import styles from "./play.module.scss";
import { useFocusOnChange } from "./useFocusOnChange";

const order = [
  { name: "Commit", icon: PiGitCommitBold, color: "#C2410C", hint: "Everything starts when a developer saves a change to Git." },
  { name: "Build", icon: PiHammerFill, color: "#A16207", hint: "The committed code has to become something you can run." },
  { name: "Unit tests", icon: PiTestTubeFill, color: "#7E22CE", hint: "Check that the build works before spending time on slower checks." },
  { name: "Security scan", icon: PiShieldCheckFill, color: "#BE123C", hint: "Look for vulnerabilities before anything is released." },
  { name: "Deploy", icon: PiRocketLaunchFill, color: "#1D4ED8", hint: "The change passed its checks, so it can go live." },
  { name: "Monitor", icon: PiPulseBold, color: "#047857", hint: "Once it is live, watch how it behaves." },
];
// Fixed shuffle, so the server and the browser render the same page
const shuffled = [3, 0, 5, 2, 4, 1];
export const pipelineMax = order.length * 10;

export function BuildPipeline({ onScore }: GameProps) {
  const [placed, setPlaced] = useState(0);
  const [missed, setMissed] = useState<number | null>(null);
  const [points, setPoints] = useState(0);
  const [game, setGame] = useState(0);
  const prompt = useFocusOnChange<HTMLParagraphElement>(`${game}-${placed}`);
  const finished = placed === order.length;

  const choose = (i: number) => {
    if (i !== placed) return setMissed(i);
    const total = points + (missed === null ? 10 : 5);
    setPoints(total);
    onScore(total);
    setMissed(null);
    setPlaced(placed + 1);
  };
  const restart = () => {
    setPlaced(0);
    setMissed(null);
    setPoints(0);
    setGame(game + 1);
  };

  return (
    <>
      <ol className={styles.pipe} style={{ "--filled": Math.max(0, placed - 1) / (order.length - 1) } as CSSProperties} aria-label="Pipeline stages in place">
        {order.map(({ name, icon: Icon, color }, i) => (
          <li key={name} data-on={i < placed} data-now={i === placed} style={{ "--stage": color } as CSSProperties}>
            <span className={styles.node}>{i < placed ? <Icon aria-hidden="true" /> : i + 1}</span>
            <span className={styles.nodeName}>{i < placed ? name : "Empty"}</span>
          </li>
        ))}
      </ol>
      {finished ? (
        <Finish focusRef={prompt} title="Pipeline is live!" text="Every change is now tested and scanned before it is released." points={points} max={pipelineMax} onAgain={restart} />
      ) : (
        <>
          <p className={styles.prompt} ref={prompt} tabIndex={-1}>What comes {placed === 0 ? "first" : placed === 5 ? "last" : "next"}? Stage {placed + 1} of {order.length}</p>
          <ul className={styles.stages}>
            {shuffled.filter((i) => i >= placed).map((i) => {
              const { name, icon: Icon, color } = order[i];
              return (
                <li key={name}>
                  <button type="button" className={styles.stage} data-state={missed === i ? "wrong" : undefined} style={{ "--stage": color } as CSSProperties} onClick={() => choose(i)}>
                    <span aria-hidden="true"><Icon /></span>
                    {name}
                  </button>
                </li>
              );
            })}
          </ul>
          <Feedback good={missed === null}>{missed !== null ? `✗ Not yet. ${order[placed].hint}` : placed > 0 && `✓ Stage added: ${order[placed - 1].name}.`}</Feedback>
        </>
      )}
    </>
  );
}
