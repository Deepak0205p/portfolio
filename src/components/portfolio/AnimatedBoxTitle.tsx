"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/#home", targetId: "home", label: "Home" },
  { href: "/#about", targetId: "about", label: "About me" },
  { href: "/#skills", targetId: "skills", label: "Skills" },
  { href: "/#portfolio", targetId: "portfolio", label: "Projects" },
  { href: "/#contact", targetId: "contact", label: "Contact" },
];

function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
  const el = document.getElementById(targetId);
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

interface AnimatedBoxTitleProps {
  children: React.ReactNode;
  asH1?: boolean;
  color?: string;
}

/**
 * Ordered section navigation bar where the active page/section box
 * animates its 4-side SVG border on view/load (no duplicate big box).
 */
export default function AnimatedBoxTitle({
  children,
  asH1 = false,
  color = "var(--fg-black)",
}: AnimatedBoxTitleProps) {
  const reduceMotion = useReducedMotion();
  const Heading = asH1 ? motion.h1 : motion.h2;

  const rectProps = asH1
    ? {
        initial: reduceMotion ? false : ({ pathLength: 0 } as object),
        animate: { pathLength: 1 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      }
    : {
        initial: reduceMotion ? false : ({ pathLength: 0 } as object),
        whileInView: { pathLength: 1 },
        viewport: { once: false, amount: "some" as const },
        transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
      };

  const headingProps = asH1
    ? {
        initial: reduceMotion ? false : ({ opacity: 0, y: 4 } as object),
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.32, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
      }
    : {
        initial: reduceMotion ? false : ({ opacity: 0, y: 4 } as object),
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false, amount: "some" as const },
        transition: { duration: 0.32, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div className="fg-title-row">
      <nav className="fg-section-nav" aria-label="Section navigation">
        {NAV_ITEMS.map((item) => {
          const isActive =
            typeof children === "string" &&
            children.trim().toLowerCase() === item.label.toLowerCase();

          if (isActive) {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.targetId)}
                className="fg-section-nav-link is-active-animated"
                aria-current="page"
                style={{ color }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 44"
                  preserveAspectRatio="none"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                  }}
                >
                  <motion.rect
                    x="1.5"
                    y="1.5"
                    width="197"
                    height="41"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    vectorEffect="non-scaling-stroke"
                    {...rectProps}
                  />
                </svg>

                <Heading
                  {...headingProps}
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-head), sans-serif",
                    fontSize: "12.5px",
                    fontWeight: 800,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color,
                    lineHeight: 1.2,
                  }}
                >
                  {children}
                </Heading>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.targetId)}
              className="fg-section-nav-link"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
