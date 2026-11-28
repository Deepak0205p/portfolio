"use client";

import { useEffect, useRef, useState } from "react";
import { ROLES } from "./data";

export default function TypingRole() {
  const [text, setText] = useState("");
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = ROLES[roleIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        setText(word.slice(0, charIdx.current));
        if (charIdx.current === word.length) {
          deleting.current = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 58);
      } else {
        charIdx.current--;
        setText(word.slice(0, charIdx.current));
        if (charIdx.current === 0) {
          deleting.current = false;
          roleIdx.current = (roleIdx.current + 1) % ROLES.length;
          timer = setTimeout(tick, 380);
          return;
        }
        timer = setTimeout(tick, 26);
      }
    };

    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero-role mono">
      {"> "}
      <span id="typed">{text}</span>
      <span className="caret">_</span>
    </div>
  );
}
