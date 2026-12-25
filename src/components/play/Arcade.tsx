"use client";

import { type CSSProperties, useState } from "react";
import { PiBugBeetleFill, PiGameControllerFill, PiLightningFill, PiMedalFill, PiPipeFill } from "react-icons/pi";
import { BuildPipeline, pipelineMax } from "./BuildPipeline";
import { Quiz, quizMax } from "./Quiz";
import { SpotMisconfig, spotMax } from "./SpotMisconfig";
import styles from "./play.module.scss";

const games = [
  { title: "Leak Hunter", text: "Find the one risky line before you run out of lives.", badge: "Hunter", icon: PiBugBeetleFill, from: "#E11D48", to: "#7F1D4E", max: spotMax, Game: SpotMisconfig },
  { title: "Security Sprint", text: "Five quick questions. Keep your streak alive.", badge: "Sprinter", icon: PiLightningFill, from: "#7C3AED", to: "#3730A3", max: quizMax, Game: Quiz },
  { title: "Pipeline Builder", text: "Connect six stages in the right order and go live.", badge: "Builder", icon: PiPipeFill, from: "#0E7490", to: "#065F46", max: pipelineMax, Game: BuildPipeline },
];
const total = games.reduce((sum, { max }) => sum + max, 0);

export function Arcade({ title, intro }: { title: string; intro: string }) {
  const [active, setActive] = useState(0);
  // Best score in each game, kept only while this page is open
  const [best, setBest] = useState(games.map(() => 0));
  const score = best.reduce((sum, points) => sum + points, 0);
  const rank = score === total ? "Guardian" : score >= total / 2 ? "Engineer" : score > 0 ? "Explorer" : "Ready to play";

  const choose = (i: number) => {
    setActive(i);
    // On phones the game sits below the cards, so bring it into view
    requestAnimationFrame(() => {
      const heading = document.getElementById(`game-${i}`);
      if (!heading || heading.getBoundingClientRect().top < innerHeight * 0.6) return;
      heading.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  };

  return (
    <div className={styles.arcade}>
      <header className={styles.hero}>
        <div>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className={styles.score}>
            <span><strong>{score}</strong> / {total} points</span>
            <span>{rank}</span>
            <span className={styles.meter} aria-hidden="true"><i style={{ width: `${(score / total) * 100}%` }} /></span>
          </div>
        </div>
        <div className={styles.art} aria-hidden="true">
          <span><PiGameControllerFill /></span>
          {games.map(({ badge, icon: Icon, from, to }) => <i key={badge} style={{ "--from": from, "--to": to } as CSSProperties}><Icon /></i>)}
        </div>
      </header>

      <div className={styles.cards} role="group" aria-label="Choose a game">
        {games.map(({ title, text, badge, icon: Icon, from, to, max }, i) => (
          <button key={title} type="button" className={styles.card} aria-pressed={active === i} style={{ "--from": from, "--to": to } as CSSProperties} onClick={() => choose(i)}>
            <Icon className={styles.cardArt} aria-hidden="true" />
            <span className={styles.cardIcon} aria-hidden="true"><Icon /></span>
            <strong>{title}</strong>
            <span className={styles.cardText}>{text}</span>
            <span className={styles.cardScore}>{best[i] === max ? <><PiMedalFill aria-hidden="true" /> {badge} badge</> : `Best ${best[i]} / ${max}`}</span>
          </button>
        ))}
      </div>

      {games.map(({ title, icon: Icon, from, to, Game }, i) => (
        <section key={title} hidden={active !== i} className={styles.game} aria-labelledby={`game-${i}`} style={{ "--from": from, "--to": to } as CSSProperties}>
          <h2 id={`game-${i}`}><span aria-hidden="true"><Icon /></span>{title}</h2>
          <Game onScore={(points) => setBest((now) => now.map((value, n) => (n === i ? Math.max(value, points) : value)))} />
        </section>
      ))}
    </div>
  );
}
