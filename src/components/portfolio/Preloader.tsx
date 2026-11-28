"use client";

import { useEffect, useState } from "react";
import { BOOT_LINES } from "./data";

export default function Preloader() {
  const [lines, setLines] = useState<{ text: string; dim: boolean }[]>([]);
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    BOOT_LINES.forEach((line, i) => {
      timers.push(
        setTimeout(() => {
          setLines((prev) => [...prev, line]);
        }, i * 240)
      );
    });

    timers.push(
      setTimeout(() => setHidden(true), BOOT_LINES.length * 240 + 420)
    );
    timers.push(
      setTimeout(() => setGone(true), BOOT_LINES.length * 240 + 1200)
    );
    // Failsafe: never trap the user behind the preloader
    timers.push(setTimeout(() => setHidden(true), 4500));

    return () => timers.forEach(clearTimeout);
  }, []);

  if (gone) return null;

  return (
    <div id="preloader" className={hidden ? "hide" : ""} aria-hidden="true">
      <div className="pre-terminal">
        <div className="pre-head">
          <span className="dot d1" />
          <span className="dot d2" />
          <span className="dot d3" />
          <span className="pre-title">deepak@sovereign-ai: ~</span>
        </div>
        <pre className="pre-lines">
          {lines.map((line, i) => (
            <span key={i} className={line.dim ? "dim" : ""}>
              {line.text + "\n"}
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}
