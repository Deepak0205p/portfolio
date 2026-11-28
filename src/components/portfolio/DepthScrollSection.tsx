"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface DepthScrollSectionProps {
  children: React.ReactNode;
  zIndex: number;
  isLast?: boolean;
  sectionId?: string;
}

/**
 * Brisk, smooth slide-in section transition when entering the viewport.
 * On mobile (≤ 767 px) the 3-D depth animation is disabled so sections
 * stack flat and don't clip or overflow on small screens.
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

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 767);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const disableAnimation = reduceMotion || isMobile;

  return (
    <div
      ref={containerRef}
      id={sectionId}
      className={isLast ? "fg-depth-stage fg-depth-last" : "fg-depth-stage"}
      style={{ zIndex, position: "relative" }}
    >
      <motion.div
        className={isLast ? "fg-depth-card fg-depth-card-last" : "fg-depth-card"}
        initial={disableAnimation ? false : { opacity: 0, y: 44 }}
        animate={
          disableAnimation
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
