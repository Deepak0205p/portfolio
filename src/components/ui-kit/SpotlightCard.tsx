"use client";

import { useCallback, useRef } from "react";

interface SpotlightCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** rgba color of the mouse-follow glow */
  color?: string;
  as?: "div" | "article" | "a";
}

/**
 * Magic-UI style spotlight card: a soft radial glow follows the cursor
 * across the card surface. Pure CSS variables + one mousemove listener.
 */
export default function SpotlightCard({
  children,
  className = "",
  color = "rgba(139, 92, 246, 0.14)",
  as = "div",
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      className={`spotlight ${className}`}
      style={{ "--spot": color } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}
