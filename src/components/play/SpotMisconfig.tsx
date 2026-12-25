"use client";

import { useState } from "react";
import { SiKubernetes } from "react-icons/si";
import { AwsLogo } from "../portfolio/AwsLogo";
import { Feedback, Finish, Hearts, Steps, type GameProps } from "./GameFrame";
import styles from "./play.module.scss";
import { useFocusOnChange } from "./useFocusOnChange";

const rounds = [
  {
    icon: AwsLogo,
    file: "security-group.yaml",
    title: "Security group for a public website",
    lines: [
      "SecurityGroupIngress:",
      "  - Description: HTTPS for visitors",
      "    IpProtocol: tcp",
      "    FromPort: 443",
      "    ToPort: 443",
      "    CidrIp: 0.0.0.0/0",
      "  - Description: SSH for admins",
      "    IpProtocol: tcp",
      "    FromPort: 22",
      "    ToPort: 22",
      "    CidrIp: 0.0.0.0/0",
    ],
    risky: 10,
    hint: "A public website needs HTTPS open to everyone. Who needs the other port?",
    why: "This opens SSH to the whole internet. Allow only a trusted IP range, or use AWS Systems Manager Session Manager and close port 22.",
  },
  {
    icon: AwsLogo,
    file: "iam-policy.json",
    title: "IAM policy for an app that reads its own reports bucket",
    lines: [
      "{",
      '  "Version": "2012-10-17",',
      '  "Statement": [{',
      '    "Effect": "Allow",',
      '    "Action": "s3:GetObject",',
      '    "Resource": "*"',
      "  }]",
      "}",
    ],
    risky: 5,
    hint: "The app should read one bucket. What limits it to that bucket?",
    why: "The wildcard lets the app read objects in any bucket. Limit it to the one it needs, such as arn:aws:s3:::reports-bucket/*.",
  },
  {
    icon: SiKubernetes,
    file: "deployment.yaml",
    title: "Kubernetes container settings",
    lines: [
      "containers:",
      "  - name: api",
      "    image: registry.example.com/api:1.4.2",
      "    securityContext:",
      "      runAsNonRoot: true",
      "      readOnlyRootFilesystem: true",
      "      privileged: true",
    ],
    risky: 6,
    hint: "Two of these settings protect the node. One removes that protection.",
    why: "A privileged container gets almost full access to the node it runs on. Remove this line, and add only the capabilities the app needs.",
  },
];

const lives = 3;
export const spotMax = rounds.length * lives * 10;

/** Colours the key and the value of a config line */
function Code({ line }: { line: string }) {
  const [, key, value] = line.match(/^(\s*(?:- )?"?[\w]+"?:)(.*)$/) ?? [];
  return key ? <><span className={styles.key}>{key}</span>{value}</> : <>{line}</>;
}

export function SpotMisconfig({ onScore }: GameProps) {
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [points, setPoints] = useState(0);
  const prompt = useFocusOnChange<HTMLParagraphElement>(round);
  const finished = round === rounds.length;

  if (finished) {
    const restart = () => { setRound(0); setPoints(0); };
    return <Finish focusRef={prompt} title={points === spotMax ? "Nothing gets past you!" : "All leaks closed!"} text="Small settings cause big incidents. You now know three to look for." points={points} max={spotMax} onAgain={restart} />;
  }

  const { title, icon: Icon, file, lines, risky, hint, why } = rounds[round];
  const left = lives - wrong.length;
  const over = solved || left === 0;

  const pick = (i: number) => {
    if (over || wrong.includes(i)) return;
    if (i !== risky) return setWrong([...wrong, i]);
    setSolved(true);
    setPoints(points + left * 10);
    onScore(points + left * 10);
  };
  const next = () => {
    setWrong([]);
    setSolved(false);
    setRound(round + 1);
  };

  return (
    <>
      <div className={styles.bar}><Steps total={rounds.length} done={round} /><span>Round {round + 1} of {rounds.length}</span><Hearts left={left} total={lives} /></div>
      <p className={styles.prompt} ref={prompt} tabIndex={-1}>{title}</p>
      <p className={styles.help}>Tap the risky line. A wrong tap costs a life.</p>
      <div className={styles.editor}>
        <div className={styles.editorTop}><span className={styles.dots} aria-hidden="true"><i /><i /><i /></span><span className={styles.file}><span className={styles.fileIcon}><Icon aria-hidden="true" color="#326CE5" /></span>{file}</span></div>
        <ol className={styles.code}>
          {lines.map((line, i) => (
            <li key={`${round}-${i}`}>
              <button
                type="button"
                className={styles.line}
                aria-disabled={over}
                data-state={i === risky && over ? "right" : wrong.includes(i) ? "wrong" : undefined}
                onClick={() => pick(i)}
              >
                <span className={styles.number} aria-hidden="true">{i + 1}</span>
                <span className={styles.text}><Code line={line} /></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <Feedback good={solved}>
        {solved ? `✓ Found it! +${left * 10} points. ${why}` : left === 0 ? `✗ Out of lives. Line ${risky + 1} is the risky one. ${why}` : wrong.length > 0 && `✗ Not that line. ${hint}`}
      </Feedback>
      {over && <button type="button" className={styles.next} onClick={next}>{round + 1 < rounds.length ? "Next round" : "See my score"}</button>}
    </>
  );
}
