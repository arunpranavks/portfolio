"use client";

import { useState } from "react";
import { Button, Heading } from "@/once-ui/components";
import styles from "./play.module.scss";
import { useFocusOnChange } from "./useFocusOnChange";

const order = [
  { name: "Commit", hint: "Everything starts when a developer saves a change to Git." },
  { name: "Build", hint: "The committed code has to become something you can run." },
  { name: "Unit tests", hint: "Check that the build works before spending time on slower checks." },
  { name: "Security scan", hint: "Look for vulnerabilities before anything is released." },
  { name: "Deploy", hint: "The change passed its checks, so it can go live." },
  { name: "Monitor", hint: "Once it is live, watch how it behaves." },
];
// Fixed shuffle, so the server and the browser render the same page
const shuffled = [3, 0, 5, 2, 4, 1];

export function BuildPipeline() {
  const [placed, setPlaced] = useState(0);
  const [message, setMessage] = useState("");
  const [game, setGame] = useState(0);
  const prompt = useFocusOnChange<HTMLParagraphElement>(`${game}-${placed}`);
  const finished = placed === order.length;

  const choose = (i: number) => {
    if (i !== placed) return setMessage(`✗ Not yet. ${order[placed].hint}`);
    setPlaced(placed + 1);
    setMessage(i + 1 === order.length ? "✓ Pipeline complete. Every change is tested and scanned before release." : `✓ ${order[i].name} is in place.`);
  };
  const restart = () => {
    setPlaced(0);
    setMessage("");
    setGame(game + 1);
  };

  return (
    <section className={styles.game} aria-labelledby="build-title">
      <Heading as="h2" id="build-title" variant="heading-strong-l">
        Build the pipeline
      </Heading>
      <p className={styles.prompt} ref={prompt} tabIndex={-1}>
        {finished ? "Your pipeline" : `Tap stage ${placed + 1} of ${order.length}`}
      </p>
      <ol className={styles.built} aria-label="Stages in place">
        {order.slice(0, placed).map(({ name }, i) => (
          <li key={name}>
            {i + 1}. {name}
          </li>
        ))}
      </ol>
      {!finished && (
        <ul className={styles.list}>
          {shuffled
            .filter((i) => i >= placed)
            .map((i) => (
              <li key={order[i].name}>
                <button type="button" className={styles.option} onClick={() => choose(i)}>
                  {order[i].name}
                </button>
              </li>
            ))}
        </ul>
      )}
      <p className={styles.feedback} role="status">
        {message}
      </p>
      {finished && (
        <div className={styles.actions}>
          <Button variant="secondary" onClick={restart}>
            Play again
          </Button>
        </div>
      )}
    </section>
  );
}
