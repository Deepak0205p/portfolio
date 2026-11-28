"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface TextSegment {
  text: string;
  highlight?: boolean;
  href?: string;
}

interface WordRevealProps {
  segments: TextSegment[];
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}

/**
 * Smoothly reveals text character-by-character when scrolled into view,
 * keeping words intact (no mid-word line breaks) and supporting highlighted phrases.
 */
export default function WordReveal({
  segments,
  className,
  style,
  delay = 0,
}: WordRevealProps) {
  const reduceMotion = useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth <= 767);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (reduceMotion || mobile) {
    return (
      <p className={className} style={style}>
        {segments.map((seg, i) => {
          const inner = seg.highlight ? (
            <strong
              key={i}
              style={{
                fontWeight: 700,
                color: "#0a0a0a",
              }}
            >
              {seg.text}
            </strong>
          ) : (
            <span key={i}>{seg.text}</span>
          );

          if (seg.href) {
            return (
              <a
                key={i}
                href={seg.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0a0a0a", fontWeight: 700 }}
              >
                {seg.text}
              </a>
            );
          }

          return inner;
        })}
      </p>
    );
  }

  return (
    <motion.p
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.011,
            delayChildren: delay,
          },
        },
      }}
    >
      {segments.map((seg, sIdx) => {
        const words = seg.text.split(" ");
        const content = words.map((word, wIdx) => (
          <span
            key={`${sIdx}-${wIdx}`}
            style={{
              display: "inline-block",
              marginRight: "0.28em",
              fontWeight: seg.highlight ? 700 : undefined,
              color: seg.highlight ? "#0a0a0a" : undefined,
            }}
          >
            {Array.from(word).map((char, cIdx) => (
              <motion.span
                key={`${sIdx}-${wIdx}-${cIdx}`}
                style={{ display: "inline-block" }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { duration: 0.14, ease: "easeOut" },
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ));

        if (seg.href) {
          return (
            <a
              key={sIdx}
              href={seg.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline",
                color: "#0a0a0a",
                fontWeight: 700,
              }}
            >
              {content}
            </a>
          );
        }

        return content;
      })}
    </motion.p>
  );
}
