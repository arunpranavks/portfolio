"use client";

import { useState } from "react";
import { Button, Heading } from "@/once-ui/components";
import styles from "./play.module.scss";
import { useFocusOnChange } from "./useFocusOnChange";

const questions = [
  {
    q: "What does “shift left” mean in DevSecOps?",
    options: ["Moving servers to another region", "Testing security earlier in development", "Rolling back a failed release"],
    answer: 1,
    why: "Problems found while code is being written are usually easier and cheaper to fix than problems found in production.",
  },
  {
    q: "An AWS access key was pushed to a public repository. What comes first?",
    options: ["Delete the commit", "Make the repository private", "Revoke the key and issue a new one"],
    answer: 2,
    why: "Assume the key is already copied. Cleaning up Git history helps later, but only revoking the key stops it from working.",
  },
  {
    q: "Which check looks for known vulnerabilities in open-source libraries?",
    options: ["Software composition analysis (SCA)", "Load testing", "Code formatting"],
    answer: 0,
    why: "SCA compares your dependencies with databases of known vulnerabilities. SAST, in contrast, analyses the code you wrote.",
  },
  {
    q: "What does least privilege mean for an IAM role?",
    options: ["Only administrators can use it", "It has only the permissions its task needs", "It expires every day"],
    answer: 1,
    why: "If a tightly limited role is compromised, an attacker can do far less with it.",
  },
  {
    q: "Why pin a container image to a digest instead of the “latest” tag?",
    options: ["Images download faster", "It removes all vulnerabilities", "You always deploy the exact image you tested"],
    answer: 2,
    why: "A tag can point to a different image tomorrow. A digest identifies one exact image, although you still need to scan and update it.",
  },
];

export function Quiz() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const prompt = useFocusOnChange<HTMLParagraphElement>(index);
  const finished = index === questions.length;

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === questions[index].answer) setScore(score + 1);
  };
  const next = () => {
    setPicked(null);
    setIndex(index + 1);
  };
  const restart = () => {
    setPicked(null);
    setScore(0);
    setIndex(0);
  };

  return (
    <section className={styles.game} aria-labelledby="quiz-title">
      <Heading as="h2" id="quiz-title" variant="heading-strong-l">
        DevSecOps quiz
      </Heading>
      {finished ? (
        <>
          <p className={styles.prompt} ref={prompt} tabIndex={-1}>
            You got {score} of {questions.length} right.
          </p>
          <div className={styles.actions}>
            <Button variant="secondary" onClick={restart}>
              Try again
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className={styles.progress}>
            Question {index + 1} of {questions.length}
          </p>
          <p className={styles.prompt} ref={prompt} tabIndex={-1}>
            {questions[index].q}
          </p>
          <ul className={styles.list}>
            {questions[index].options.map((option, i) => {
              const right = picked !== null && i === questions[index].answer;
              const wrong = picked === i && !right;
              return (
                <li key={option}>
                  <button
                    type="button"
                    className={styles.option}
                    aria-disabled={picked !== null}
                    data-state={right ? "right" : wrong ? "wrong" : undefined}
                    onClick={() => choose(i)}
                  >
                    {right && "✓ "}
                    {wrong && "✗ "}
                    {option}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className={styles.feedback} role="status">
            {picked !== null &&
              `${picked === questions[index].answer ? "Correct." : "Not quite."} ${questions[index].why}`}
          </p>
          {picked !== null && (
            <div className={styles.actions}>
              <Button variant="secondary" onClick={next}>
                {index + 1 < questions.length ? "Next question" : "See my score"}
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
