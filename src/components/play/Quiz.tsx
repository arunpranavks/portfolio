"use client";

import { useState } from "react";
import { PiArrowFatLinesLeftFill, PiFingerprintFill, PiFireFill, PiKeyFill, PiLockKeyFill, PiPackageFill } from "react-icons/pi";
import { AutoNext, Feedback, Finish, Steps, type GameProps } from "./GameFrame";
import styles from "./play.module.scss";
import { useFocusOnChange } from "./useFocusOnChange";

const questions = [
  {
    icon: PiArrowFatLinesLeftFill,
    q: "What does “shift left” mean in DevSecOps?",
    options: ["Moving servers to another region", "Testing security earlier in development", "Rolling back a failed release"],
    answer: 1,
    why: "Problems found while code is being written are usually easier and cheaper to fix than problems found in production.",
  },
  {
    icon: PiKeyFill,
    q: "An AWS access key was pushed to a public repository. What comes first?",
    options: ["Delete the commit", "Make the repository private", "Revoke the key and issue a new one"],
    answer: 2,
    why: "Assume the key is already copied. Cleaning up Git history helps later, but only revoking the key stops it from working.",
  },
  {
    icon: PiPackageFill,
    q: "Which check looks for known vulnerabilities in open-source libraries?",
    options: ["Software composition analysis (SCA)", "Load testing", "Code formatting"],
    answer: 0,
    why: "SCA compares your dependencies with databases of known vulnerabilities. SAST, in contrast, analyses the code you wrote.",
  },
  {
    icon: PiLockKeyFill,
    q: "What does least privilege mean for an IAM role?",
    options: ["Only administrators can use it", "It has only the permissions its task needs", "It expires every day"],
    answer: 1,
    why: "If a tightly limited role is compromised, an attacker can do far less with it.",
  },
  {
    icon: PiFingerprintFill,
    q: "Why pin a container image to a digest instead of the “latest” tag?",
    options: ["Images download faster", "It removes all vulnerabilities", "You always deploy the exact image you tested"],
    answer: 2,
    why: "A tag can point to a different image tomorrow. A digest identifies one exact image, although you still need to scan and update it.",
  },
];

export const quizMax = questions.length * 10;

export function Quiz({ onScore }: GameProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const prompt = useFocusOnChange<HTMLParagraphElement>(index);

  if (index === questions.length) {
    const restart = () => { setIndex(0); setPoints(0); setStreak(0); };
    return <Finish focusRef={prompt} title={points === quizMax ? "Perfect round!" : points >= quizMax / 2 ? "Well played!" : "Good start!"} text="Every answer here is a habit that keeps real systems safe." points={points} max={quizMax} onAgain={restart} />;
  }

  const { q, icon: Icon, options, answer, why } = questions[index];
  const correct = picked === answer;
  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i !== answer) return setStreak(0);
    setStreak(streak + 1);
    setPoints(points + 10);
    onScore(points + 10);
  };
  const next = () => {
    setPicked(null);
    setIndex(index + 1);
  };

  return (
    <>
      <div className={styles.bar}><Steps total={questions.length} done={index} /><span>Question {index + 1} of {questions.length}</span>{streak > 1 && <span className={styles.streak}><PiFireFill aria-hidden="true" /> {streak} in a row</span>}</div>
      <div className={styles.question}>
        <span className={styles.questionIcon} aria-hidden="true"><Icon /></span>
        <p className={styles.prompt} ref={prompt} tabIndex={-1}>{q}</p>
      </div>
      <ul className={styles.answers}>
        {options.map((option, i) => {
          const right = picked !== null && i === answer;
          const wrong = picked === i && !right;
          return (
            <li key={option}>
              <button type="button" className={styles.answer} aria-disabled={picked !== null} data-state={right ? "right" : wrong ? "wrong" : undefined} onClick={() => choose(i)}>
                <span className={styles.letter} aria-hidden="true">{right ? "✓" : wrong ? "✗" : "ABC"[i]}</span>
                {option}
              </button>
            </li>
          );
        })}
      </ul>
      <Feedback good={correct}>{picked !== null && `${correct ? "✓ Correct! +10 points." : "✗ Not quite."} ${why}`}</Feedback>
      {picked !== null && <AutoNext seconds={correct ? 4 : 7} onNext={next}>{index + 1 < questions.length ? "Next question" : "See my score"}</AutoNext>}
    </>
  );
}
