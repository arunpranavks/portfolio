"use client";

import { useState } from "react";
import { Button, Heading } from "@/once-ui/components";
import styles from "./play.module.scss";
import { useFocusOnChange } from "./useFocusOnChange";

const rounds = [
  {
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

export function SpotMisconfig() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const prompt = useFocusOnChange<HTMLParagraphElement>(round);
  const { title, lines, risky, hint, why } = rounds[round];
  const solved = picked === risky;

  const next = () => {
    setPicked(null);
    setRound((round + 1) % rounds.length);
  };

  return (
    <section className={styles.game} aria-labelledby="spot-title">
      <Heading as="h2" id="spot-title" variant="heading-strong-l">
        Spot the misconfiguration
      </Heading>
      <p className={styles.progress}>
        Round {round + 1} of {rounds.length}. Tap the risky line.
      </p>
      <p className={styles.prompt} ref={prompt} tabIndex={-1}>
        {title}
      </p>
      <ol className={`${styles.list} ${styles.code}`}>
        {lines.map((line, i) => (
          <li key={i}>
            <button
              type="button"
              className={styles.line}
              aria-disabled={solved}
              data-state={picked === i ? (solved ? "right" : "wrong") : undefined}
              onClick={() => !solved && setPicked(i)}
            >
              {line}
            </button>
          </li>
        ))}
      </ol>
      <p className={styles.feedback} role="status">
        {picked !== null && (solved ? `✓ Correct. ${why}` : `✗ Not that line. ${hint}`)}
      </p>
      {solved && (
        <div className={styles.actions}>
          <Button variant="secondary" onClick={next}>
            {round + 1 < rounds.length ? "Next round" : "Play again"}
          </Button>
        </div>
      )}
    </section>
  );
}
