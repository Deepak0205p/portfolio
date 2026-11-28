"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Mail, Github, Globe, ArrowDown, Linkedin, Instagram } from "lucide-react";
import { AGENCY, EMAIL, GITHUB } from "./PortfolioSections";

const LINKEDIN = "https://www.linkedin.com/in/deepak-singh-patel-843451410";
const INSTAGRAM = "https://www.instagram.com/deepak.devzzz";
const X_PROFILE = "https://x.com/deepak_s_patel";

/** Returns true if window width is ≤ 767 (mobile). Safe to call in browser-only code. */
function isMobile() {
  if (typeof window === "undefined") return false;
  return window.innerWidth <= 767;
}

export default function PortfolioHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const mobile = isMobile();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // On mobile we disable all 3-D depth-scroll transforms so the hero
  // renders as a flat, full-width section that doesn't misalign on small screens.
  const scale       = useTransform(scrollYProgress, [0, 0.65, 1], mobile ? [1,1,1]       : [1, 1, 0.86]);
  const rotateX     = useTransform(scrollYProgress, [0, 0.65, 1], mobile ? [0,0,0]       : [0, 0, -55]);
  const y           = useTransform(scrollYProgress, [0, 0.65, 1], mobile ? [0,0,0]       : [0, 0, -40]);
  const opacity     = useTransform(scrollYProgress, [0, 0.65, 1], mobile ? [1,1,1]       : [1, 1, 0.1]);
  const borderRadius= useTransform(scrollYProgress, [0, 0.65, 1], mobile ? [0,0,0]       : [0, 0, 28]);
  const boxShadow   = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    mobile
      ? ["0 0 0 rgba(0,0,0,0)", "0 0 0 rgba(0,0,0,0)", "0 0 0 rgba(0,0,0,0)"]
      : ["0 0 0 rgba(0,0,0,0)", "0 0 0 rgba(0,0,0,0)", "0 24px 60px rgba(0,0,0,0.35)"]
  );

  const portraitY     = useTransform(scrollYProgress, [0, 1], mobile ? [0, 0]  : [0, -45]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], mobile ? [1, 1]  : [1, 1.08]);
  const diagClip      = useTransform(
    scrollYProgress,
    [0, 1],
    [
      "polygon(16% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "polygon(6% 0%, 100% 0%, 100% 100%, 12% 100%)",
    ]
  );
  const diagY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  const motionProps = reduceMotion || mobile
    ? { style: { paddingTop: "72px" } }
    : {
        style: {
          paddingTop: "72px",
          scale,
          rotateX,
          y,
          opacity,
          borderRadius,
          boxShadow,
          transformOrigin: "center bottom",
        },
      };

  return (
    <div ref={containerRef} className="fg-hero-stage">
      <motion.section className="fg-hero" id="top" {...motionProps}>
        {/* Diagonal dark panel — hidden on mobile via CSS */}
        <motion.div
          className="fg-hero-diag"
          aria-hidden="true"
          initial={reduceMotion || mobile ? false : { x: "100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={
            reduceMotion || mobile
              ? undefined
              : { clipPath: diagClip, y: diagY }
          }
        />

        <div className="fg-container fg-hero-grid" style={{ paddingBottom: 0 }}>
          {/* LEFT: Text content */}
          <motion.div
            style={{ paddingBottom: mobile ? "0" : "64px" }}
            initial={reduceMotion || mobile ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="fg-hero-kicker">Hi, I am</p>
            <div style={{ overflow: "hidden" }}>
              <motion.h1
                className="fg-hero-name"
                initial={reduceMotion || mobile ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                Deepak Singh Patel
              </motion.h1>
            </div>
            <p className="fg-hero-role">
              Full-Stack Developer &amp; AI Systems Engineer
            </p>
            <p
              style={{
                marginTop: "14px",
                maxWidth: "480px",
                fontSize: "14px",
                lineHeight: 1.7,
                color: "#262626",
              }}
            >
              <strong>Founder of Amber Flow</strong>, where I design and ship
              live web platforms like <strong>nyaybook.com</strong> and{" "}
              <strong>mptabhopal.com</strong>, self-healing API systems, and
              private AI workbenches that run completely offline on local hardware.
            </p>
            <div className="fg-hero-socials">
              <a href={`mailto:${EMAIL}`} className="fg-social-box" aria-label="Email Deepak Singh Patel">
                <Mail size={18} aria-hidden="true" />
              </a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="fg-social-box" aria-label="GitHub profile">
                <Github size={18} aria-hidden="true" />
              </a>
              <a href={AGENCY} target="_blank" rel="noopener noreferrer" className="fg-social-box" aria-label="amberflow.space website">
                <Globe size={18} aria-hidden="true" />
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="fg-social-box" aria-label="LinkedIn profile">
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="fg-social-box" aria-label="Instagram profile">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href={X_PROFILE} target="_blank" rel="noopener noreferrer" className="fg-social-box" aria-label="X profile">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {!mobile && (
              <motion.a
                href="#about"
                className="fg-hero-scroll"
                aria-label="Scroll to next section"
                animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "28px",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#525252",
                }}
              >
                <span>Scroll</span>
                <ArrowDown size={14} aria-hidden="true" />
              </motion.a>
            )}
          </motion.div>

          {/* RIGHT: Portrait image */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              alignSelf: "end",
            }}
          >
            <motion.img
              src="/hero-portrait.png"
              alt="Deepak Singh Patel"
              width={1114}
              height={1600}
              fetchPriority="high"
              initial={reduceMotion || mobile ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "relative",
                zIndex: 2,
                display: "block",
                maxWidth: "100%",
                maxHeight: mobile ? "360px" : "600px",
                width: "auto",
                height: "auto",
                filter: "drop-shadow(0 24px 36px rgba(0, 0, 0, 0.7))",
                y: reduceMotion || mobile ? 0 : portraitY,
                scale: reduceMotion || mobile ? 1 : portraitScale,
              }}
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
