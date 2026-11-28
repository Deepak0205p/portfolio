"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface DepthScrollSectionProps {
  children: React.ReactNode;
  zIndex: number;
  isLast?: boolean;
  sectionId?: string;
}

/**
 * Brisk, smooth slide-in section transition when entering the viewport.
 */
export default function DepthScrollSection({
  children,
  zIndex,
  isLast = false,
  sectionId,
}: DepthScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: false, amount: 0.04 });

  return (
    <div
      ref={containerRef}
      id={sectionId}
      className={isLast ? "fg-depth-stage fg-depth-last" : "fg-depth-stage"}
      style={{ zIndex, position: "relative" }}
    >
      <motion.div
        className={isLast ? "fg-depth-card fg-depth-card-last" : "fg-depth-card"}
        initial={reduceMotion ? false : { opacity: 0, y: 44 }}
        animate={
          reduceMotion
            ? undefined
            : isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0.2, y: 44 }
        }
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
