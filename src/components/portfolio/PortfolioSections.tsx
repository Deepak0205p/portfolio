"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Globe,
  Code2,
  Cpu,
  Wrench,
  Menu,
  X,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Phone,
  MapPin,
  User,
  FolderGit2,
} from "lucide-react";
import AnimatedBoxTitle from "./AnimatedBoxTitle";
import WordReveal from "./WordReveal";
import { PROJECTS, SKILLS } from "./data";

export const EMAIL = "deepakspatel.dev@gmail.com";
export const GITHUB = "https://github.com/Deepak0205p";
export const AGENCY = "https://amberflow.space";
export const LINKEDIN = "https://www.linkedin.com/in/deepak-singh-patel-843451410";
export const INSTAGRAM = "https://www.instagram.com/deepak.devzzz";
export const X_PROFILE = "https://x.com/deepak_s_patel";
export const PHONE = "+91 9183397822";
export const LOCATION = "Bhopal, Madhya Pradesh, India";

type FilterCat = "ALL" | "Production Web" | "AI & Systems" | "Hardware";

export function scrollToSection(
  e: React.MouseEvent<HTMLAnchorElement>,
  targetId: string
) {
  const el = document.getElementById(targetId);
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function TopBar({ dark = true }: { dark?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        background: dark ? "#111111" : "#111111",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <div className="fg-container fg-nav" style={{ padding: "14px 0" }}>
        <Link
          href="/#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="fg-logo"
          style={{ color: "#f7f7f7" }}
        >
          DSP
        </Link>

        <nav
          className="fg-nav-links"
          aria-label="Primary navigation"
          style={{ color: "#f7f7f7" }}
        >
          <Link href="/#about" onClick={(e) => scrollToSection(e, "about")}>
            About me
          </Link>
          <Link href="/#skills" onClick={(e) => scrollToSection(e, "skills")}>
            Skills
          </Link>
          <Link href="/#portfolio" onClick={(e) => scrollToSection(e, "portfolio")}>
            Projects
          </Link>
          <Link
            href="/#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="fg-nav-cta"
          >
            Contact Me
          </Link>
        </nav>

        <nav className="fg-mobile-icons" aria-label="Mobile icon navigation">
          <Link
            href="/#about"
            onClick={(e) => scrollToSection(e, "about")}
            className="fg-mobile-icon-link"
            aria-label="About me"
            title="About me"
          >
            <User size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/#skills"
            onClick={(e) => scrollToSection(e, "skills")}
            className="fg-mobile-icon-link"
            aria-label="Skills"
            title="Skills"
          >
            <Code2 size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/#portfolio"
            onClick={(e) => scrollToSection(e, "portfolio")}
            className="fg-mobile-icon-link"
            aria-label="Projects"
            title="Projects"
          >
            <FolderGit2 size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="fg-mobile-icon-link"
            aria-label="Contact Me"
            title="Contact Me"
          >
            <Mail size={16} aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          className="fg-burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          style={{ color: "#f7f7f7" }}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <nav className="fg-mobile-drawer" aria-label="Mobile navigation">
          <Link
            href="/#about"
            onClick={(e) => {
              setMenuOpen(false);
              scrollToSection(e, "about");
            }}
          >
            About me
          </Link>
          <Link
            href="/#skills"
            onClick={(e) => {
              setMenuOpen(false);
              scrollToSection(e, "skills");
            }}
          >
            Skills
          </Link>
          <Link
            href="/#portfolio"
            onClick={(e) => {
              setMenuOpen(false);
              scrollToSection(e, "portfolio");
            }}
          >
            Projects
          </Link>
          <Link
            href="/#contact"
            onClick={(e) => {
              setMenuOpen(false);
              scrollToSection(e, "contact");
            }}
          >
            Contact Me
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

export function AboutSection({ asH1 = false }: { asH1?: boolean }) {
  return (
    <section className="fg-section fg-center" id="about">
      <div className="fg-container">
        <AnimatedBoxTitle asH1={asH1}>About Me</AnimatedBoxTitle>

        <div
          className="fg-about-copy"
          style={{
            maxWidth: "860px",
            margin: "24px auto 36px",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <WordReveal
            segments={[
              { text: "I'm " },
              { text: "Deepak Singh Patel", highlight: true },
              {
                text: ", a Full-Stack Developer, AI & Multi-Agent Systems Engineer, and Founder of ",
              },
              {
                text: "Amber Flow",
                highlight: true,
                href: "https://amberflow.space",
              },
              {
                text: ", based in Bhopal, Madhya Pradesh, India. Currently pursuing B.Tech in Computer Science & Data Science (CSDS) at SOIT, RGPV Bhopal, I specialize in architecting ",
              },
              { text: "production web platforms", highlight: true },
              { text: ", " },
              { text: "air-gapped sovereign AI workbenches", highlight: true },
              {
                text: ", and local LLM runtime environments.",
              },
            ]}
            style={{
              margin: 0,
              fontSize: "17px",
              lineHeight: 1.8,
              color: "#262626",
            }}
          />
          <WordReveal
            delay={0.35}
            segments={[
              { text: "As a " },
              {
                text: "Smart India Hackathon (SIH) 2026 Nominee",
                highlight: true,
                href: "https://github.com/Deepak0205p?tab=repositories",
              },
              {
                text: " (Team Hack Busters, PS 26117 — MRPL), I designed an air-gapped enterprise AI workbench using ",
              },
              { text: "isolated Docker sandboxes", highlight: true },
              {
                text: " and zero-telemetry RAG pipelines. In production, I have engineered and shipped live portals including ",
              },
              {
                text: "NyayBook",
                highlight: true,
                href: "https://nyaybook.com",
              },
              { text: ", " },
              {
                text: "MPTA Bhopal",
                highlight: true,
                href: "https://mptabhopal.com",
              },
              { text: ", and real-time Firebase/Next.js platforms." },
            ]}
            style={{
              margin: 0,
              fontSize: "17px",
              lineHeight: 1.8,
              color: "#262626",
            }}
          />
          <WordReveal
            delay={0.7}
            segments={[
              { text: "In AI engineering, I architect " },
              { text: "autonomous multi-agent pipelines", highlight: true },
              {
                text: " with self-healing validation on Groq, and deploy quantized ",
              },
              { text: "edge inference servers", highlight: true },
              {
                text: " (llama.cpp and Baidu Unlimited-OCR) on Linux and Android Termux for fully offline document intelligence.",
              },
            ]}
            style={{
              margin: 0,
              fontSize: "17px",
              lineHeight: 1.8,
              color: "#262626",
            }}
          />
        </div>

        <div className="fg-zigzag-road" style={{ textAlign: "left" }}>
          <svg
            className="fg-zigzag-svg"
            aria-hidden="true"
            viewBox="0 0 800 520"
            preserveAspectRatio="none"
          >
            <path
              d="M 400 60 C 422 95, 422 155, 400 190 C 378 225, 378 290, 400 325 C 422 360, 422 425, 400 468"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {[
            {
              step: "01",
              side: "left",
              icon: Cpu,
              title: "Sovereign On-Premise AI",
              points: [
                "Air-gapped enterprise AI workbenches with zero outbound telemetry.",
                "Isolated Docker sandboxes for secure local model inference.",
                "Custom RAG pipelines for sensitive enterprise documentation.",
              ],
            },
            {
              step: "02",
              side: "right",
              icon: Code2,
              title: "Production Full-Stack Web",
              points: [
                "End-to-end web platforms built with Next.js, React, and TypeScript.",
                "Scalable backends using FastAPI, Node.js, and Firebase.",
                "Shipped live production portals including NyayBook and MPTA Bhopal.",
              ],
            },
            {
              step: "03",
              side: "left",
              icon: Wrench,
              title: "Multi-Agent & Edge Runtimes",
              points: [
                "Collaborative 6-agent CrewAI pipelines for autonomous coding & QA.",
                "Self-healing syntax validation powered by high-speed Groq API.",
                "Quantized GGUF models (llama.cpp + Baidu OCR) on Termux & Linux.",
              ],
            },
            {
              step: "04",
              side: "right",
              icon: Globe,
              title: "Credentials & Focus",
              points: [
                "Smart India Hackathon (SIH) 2026 Nominee (Team Hack Busters, PS 26117).",
                "B.Tech in CSDS at SOIT, RGPV Bhopal.",
                "Open to AI automation, developer tooling, and full-stack collaborations.",
              ],
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`fg-zigzag-row ${item.side === "right" ? "is-right" : "is-left"}`}
              >
                <motion.div
                  className="fg-zigzag-card"
                  initial={{ opacity: 0, x: item.side === "left" ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="fg-service-head">
                    <Icon size={18} aria-hidden="true" />
                    <span>{item.title}</span>
                  </div>
                  <ul className="fg-zigzag-points">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const SKILL_ICONS: Record<string, string> = {
  "Next.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
  React:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  HTML5:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  CSS3:
    "https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg",
  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  FastAPI:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  Java:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  C: "https://upload.wikimedia.org/wikipedia/commons/1/18/C_Programming_Language.svg",
  MySQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  MongoDB:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  SQLite:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
  Firebase:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
  Cloudflare:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg",
  "Cloudflare Workers":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg",
  Vercel:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
  Render: "https://cdn.simpleicons.org/render/000000",
  OpenAI: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/openai.svg",
  Gemini:
    "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/gemini-color.svg",
  Groq: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/groq.svg",
  Ollama: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/ollama.svg",
  Blender:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg",
  Filmora:
    "https://cdn.simpleicons.org/wondersharefilmora/00E5B4",
  Audacity:
    "https://cdn.simpleicons.org/audacity/0000CC",
  Figma:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  Arduino:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg",
  ESP32: "https://cdn.simpleicons.org/espressif/E7352C",
  "Raspberry Pi": "https://cdn.simpleicons.org/raspberrypi/A22846",
};

export function SkillsSection({ asH1 = false }: { asH1?: boolean }) {
  return (
    <section className="fg-section fg-center" id="skills">
      <div className="fg-container">
        <AnimatedBoxTitle asH1={asH1}>Skills</AnimatedBoxTitle>
        {SKILLS.map((group) => (
          <div className="fg-skills-group" key={group.index}>
            <h3 className="fg-skills-label">{group.title}</h3>
            <div className="fg-marquee-wrap">
              <div className="fg-marquee-track">
                {[...group.chips, ...group.chips, ...group.chips, ...group.chips].map((chip, idx) => {
                  const iconUrl = SKILL_ICONS[chip];
                  const isDup = idx >= group.chips.length;
                  return (
                    <div
                      className="fg-skill-tile"
                      key={`${chip}-${idx}`}
                      aria-hidden={isDup || undefined}
                    >
                      <span className="fg-skill-icon">
                        {iconUrl ? (
                          <img
                            src={iconUrl}
                            alt={isDup ? "" : chip}
                            width={48}
                            height={48}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          chip
                            .split(" ")
                            .map((w) => w[0])
                            .join("")
                            .slice(0, 3)
                            .toUpperCase()
                        )}
                      </span>
                      <span className="fg-skill-name">{chip}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const SLICE_WEIGHTS = [74, 58, 54, 68, 52, 54];

const SLICE_COLORS = [
  { top: "#6366f1", bottom: "#4338ca", edge: "#312e81" },
  { top: "#0ea5e9", bottom: "#0369a1", edge: "#0c4a6e" },
  { top: "#10b981", bottom: "#047857", edge: "#064e3b" },
  { top: "#f59e0b", bottom: "#b45309", edge: "#78350f" },
  { top: "#ec4899", bottom: "#be185d", edge: "#831843" },
  { top: "#8b5cf6", bottom: "#6d28d9", edge: "#4c1d95" },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeFracturedSlice(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number,
  seed: number
) {
  const gap = 2.6;
  const sA = startAngle + gap;
  const eA = endAngle - gap;
  const startOuter = polarToCartesian(cx, cy, rOuter, eA);
  const endOuter = polarToCartesian(cx, cy, rOuter, sA);
  const startInner = polarToCartesian(cx, cy, rInner, eA);
  const endInner = polarToCartesian(cx, cy, rInner, sA);
  const largeArc = eA - sA <= 180 ? "0" : "1";

  // Organic hand-fractured radial break points along start & end edges
  const midR1 = (rOuter + rInner) * 0.52;
  const midR2 = (rOuter + rInner) * 0.48;
  const jag1 = ((seed % 3) - 1) * 3.2;
  const jag2 = (((seed + 1) % 3) - 1) * 3.2;
  const breakStart = polarToCartesian(cx, cy, midR1, sA + jag1);
  const breakEnd = polarToCartesian(cx, cy, midR2, eA + jag2);

  return [
    "M", startOuter.x, startOuter.y,
    "A", rOuter, rOuter, 0, largeArc, 0, endOuter.x, endOuter.y,
    "L", breakStart.x, breakStart.y,
    "L", endInner.x, endInner.y,
    "A", rInner, rInner, 0, largeArc, 1, startInner.x, startInner.y,
    "L", breakEnd.x, breakEnd.y,
    "Z",
  ].join(" ");
}

function shortProjectLabel(title: string) {
  if (title.includes("Sovereign")) return "Sovereign AI";
  if (title.includes("Arduino")) return "Arduino Builds";
  return title;
}

export function ProjectsSection({ asH1 = false }: { asH1?: boolean }) {
  const reduceMotion = useReducedMotion();

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="portfolio">
      <div className="fg-portfolio-banner">
        <div className="fg-container">
          <AnimatedBoxTitle asH1={asH1} color="#111111">
            Projects
          </AnimatedBoxTitle>
        </div>
      </div>

      <div className="fg-portfolio-wrap">
        <div className="fg-container">
          <div className="fg-proj-grid">
            {PROJECTS.map((proj, idx) => {
              const liveUrl =
                proj.liveUrl ||
                (proj.meta?.startsWith("Live: ")
                  ? proj.meta.replace("Live: ", "")
                  : null);
              return (
                <motion.article
                  className="fg-proj-card"
                  key={proj.num}
                  onMouseMove={handleCardMove}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="fg-proj-top">
                    <h3 className="fg-proj-title" style={{ marginTop: 0 }}>
                      {proj.title}
                    </h3>
                    <p className="fg-proj-desc">{proj.description}</p>
                  </div>
                  <div className="fg-proj-foot">
                    <div className="fg-proj-stack">
                      {proj.chips.map((c) => (
                        <span className="fg-proj-chip" key={c}>
                          {c}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {proj.githubUrl ? (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="fg-proj-live"
                        >
                          GitHub <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {liveUrl ? (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="fg-proj-live"
                        >
                          Live Site <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ asH1 = false }: { asH1?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = "Name is required (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const digits = phone.replace(/[^\d]/g, "");
    if (digits.length < 10 || digits.length > 15) {
      next.phone = "Please enter a valid phone number (10-15 digits).";
    }
    if (message.trim().length < 10) {
      next.message = "Message is required (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setStatus("submitting");
    try {
      const sheetsWebhook = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL;
      if (sheetsWebhook) {
        await fetch(sheetsWebhook, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            message: message.trim(),
            notifyEmail: EMAIL,
          }),
        });
      } else {
        const subject = encodeURIComponent(`New Portfolio Inquiry from ${name.trim()}`);
        const body = encodeURIComponent(
          `Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim()}\n\nMessage:\n${message.trim()}`
        );
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      }

      // Reset all fields immediately after successful submission
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setErrors({});
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 4500);
    } catch {
      setStatus("error");
      setServerError("Network error. Please try again.");
    }
  };

  return (
    <section
      className="fg-section fg-center"
      id="contact"
      style={{ paddingTop: "10vh", paddingBottom: "28px" }}
    >
      <div className="fg-container">
        <AnimatedBoxTitle asH1={asH1} color="#111111">
          Contact
        </AnimatedBoxTitle>
        <p className="fg-intro-copy" style={{ marginTop: "16px" }}>
          Have a production web platform, AI automation pipeline, or hardware
          prototype in mind? Reach out directly at{" "}
          <a
            href={`mailto:${EMAIL}`}
            style={{ textDecoration: "underline", fontWeight: 700 }}
          >
            {EMAIL}
          </a>{" "}
          or send a message below.
        </p>

        <form className="fg-contact-card" onSubmit={handleSubmit} noValidate>
          <div className="fg-contact-row">
            <label className="fg-field">
              <span>Name *</span>
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                }}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <small className="fg-field-error">{errors.name}</small> : null}
            </label>
            <label className="fg-field">
              <span>Email *</span>
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <small className="fg-field-error">{errors.email}</small> : null}
            </label>
          </div>
          <label className="fg-field">
            <span>Phone Number *</span>
            <input
              type="tel"
              name="phone"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
              }}
              placeholder="+91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone ? <small className="fg-field-error">{errors.phone}</small> : null}
          </label>
          <label className="fg-field">
            <span>Message *</span>
            <textarea
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((p) => ({ ...p, message: "" }));
              }}
              placeholder="Tell me about your project, timeline, and goals..."
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? <small className="fg-field-error">{errors.message}</small> : null}
          </label>

          {serverError ? (
            <p className="fg-field-error" style={{ margin: 0 }}>
              {serverError}
            </p>
          ) : null}

          <div className="fg-contact-actions">
            <button
              type="submit"
              className="fg-contact-submit"
              disabled={status === "submitting"}
            >
              {status === "submitting"
                ? "Sending..."
                : status === "sent"
                  ? "Message Sent ✓"
                  : "Send Message ↗"}
            </button>
          </div>
        </form>

        <div className="fg-contact-bottom">
          <div className="fg-contact-meta">
            <a href={`tel:${PHONE.replace(/\s+/g, "")}`} className="fg-contact-meta-item">
              <Phone size={15} aria-hidden="true" />
              <span>{PHONE}</span>
            </a>
            <span className="fg-contact-meta-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{LOCATION}</span>
            </span>
          </div>

          <div className="fg-contact-socials">
            <a
              href={`mailto:${EMAIL}`}
              className="fg-social-box"
              aria-label="Email Deepak Singh Patel"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="fg-social-box"
              aria-label="GitHub profile"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href={AGENCY}
              target="_blank"
              rel="noopener noreferrer"
              className="fg-social-box"
              aria-label="amberflow.space website"
            >
              <Globe size={18} aria-hidden="true" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="fg-social-box"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="fg-social-box"
              aria-label="Instagram profile"
            >
              <Instagram size={18} aria-hidden="true" />
            </a>
            <a
              href={X_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="fg-social-box"
              aria-label="X profile"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
