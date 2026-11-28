export const ROLES = [
  "Full-Stack Developer",
  "AI Systems Engineer",
  "Founder @ amberflow.space",
];

export const BOOT_LINES: { text: string; dim: boolean }[] = [
  { text: "> initializing amberflow.space ...", dim: false },
  { text: "> loading production apps: nyaybook.com · mptabhopal.com", dim: false },
  { text: "> mounting local llm runtime ... qwen2-vl + paddleocr ok", dim: false },
  { text: "> api-healer proxy ....... 4.5sigma active", dim: false },
  { text: "> hello, visitor. explore my work.", dim: true },
];

export interface SkillCategory {
  index: string;
  title: string;
  chips: string[];
}

export const SKILLS: SkillCategory[] = [
  {
    index: "01",
    title: "Frontend",
    chips: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    index: "02",
    title: "Backend",
    chips: ["Python", "FastAPI", "Java", "C", "Cloudflare Workers"],
  },
  {
    index: "03",
    title: "Database",
    chips: ["MySQL", "MongoDB", "SQLite", "Firebase"],
  },
  {
    index: "04",
    title: "Cloud & Deploy",
    chips: ["Cloudflare", "Vercel", "Render"],
  },
  {
    index: "05",
    title: "AI & LLMs",
    chips: ["OpenAI", "Gemini", "Groq", "Ollama"],
  },
  {
    index: "06",
    title: "Creative & 3D",
    chips: ["Blender", "Filmora", "Audacity", "Figma"],
  },
  {
    index: "07",
    title: "Hardware",
    chips: ["Arduino", "ESP32", "Raspberry Pi"],
  },
];

export interface Project {
  num: string;
  title: string;
  badges: { label: string; gold?: boolean }[];
  description: string;
  points: string[];
  meta?: string;
  liveUrl?: string;
  githubUrl?: string;
  chips: string[];
}

export const PROJECTS: Project[] = [
  {
    num: "P.01",
    title: "API-Healer",
    badges: [{ label: "AI & Systems", gold: true }],
    description:
      "Automatically detects broken or slow APIs and creates a GitHub pull request with an AI-generated fix.",
    githubUrl: "https://github.com/Deepak0205p/API-HEALER",
    points: [
      "Detects runtime latency and payload anomalies using Welford 4.5σ statistical verification.",
      "Generates root-cause patches with Google Gemini and opens automated GitHub pull requests.",
    ],
    chips: ["Next.js", "TypeScript", "Google Gemini", "GitHub API"],
  },
  {
    num: "P.02",
    title: "NyayBook",
    badges: [{ label: "Production Web" }, { label: "Live", gold: true }],
    description:
      "Live legal-tech platform built to manage legal cases and client workflows smoothly.",
    points: [
      "Built end-to-end case workflow management and responsive legal-tech interfaces.",
      "Deployed to production as the NyayBook legal platform.",
    ],
    meta: "Live Legal-Tech Platform",
    liveUrl: "https://nyaybook.com",
    chips: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    num: "P.03",
    title: "MPTA Bhopal",
    badges: [{ label: "Production Web" }, { label: "Live", gold: true }],
    description:
      "Official website for Madhya Pradesh Taekwondo Association (Bhopal) with student and admin dashboards.",
    points: [
      "Built role-based student and administrator dashboards backed by Firebase.",
      "Shipped and hosted on Render for MPTA Bhopal.",
    ],
    meta: "Official Association Portal",
    liveUrl: "https://mptabhopal.com",
    chips: ["React", "Firebase", "Render"],
  },
  {
    num: "P.04",
    title: "Sovereign On-Premise Agentic AI Workbench",
    badges: [{ label: "AI & Systems" }, { label: "SIH 2026 Prototype", gold: true }],
    description:
      "Offline AI workbench for SIH 2026 that reads documents and runs AI tasks locally without internet.",
    points: [
      "Runs Qwen2-VL vision-language models and PaddleOCR completely offline.",
      "Executes agentic workflows in an isolated sandbox with real-time psutil network telemetry.",
    ],
    meta: "Problem Statement PS 26117",
    chips: ["Python", "FastAPI", "Qwen2-VL", "PaddleOCR"],
  },
  {
    num: "P.05",
    title: "Money Matters",
    badges: [{ label: "Production Web" }],
    description:
      "Finance learning app for Indian students with goal tracking, short reels, and AI money tips.",
    githubUrl: "https://github.com/Deepak0205p/moneymatters-webapp",
    points: [
      "Implemented Google OAuth authentication, goal roadmaps, and interactive reels.",
      "Integrated Gemini API for personalized financial insights.",
    ],
    chips: ["Next.js", "Google OAuth", "Gemini API"],
  },
  {
    num: "P.06",
    title: "Arduino Automated Assignment Writer & Smart Dustbin",
    badges: [{ label: "Hardware" }],
    description:
      "Arduino hardware projects: an automated assignment-writing robot and a sensor-based smart dustbin.",
    points: [
      "Built servo-driven kinematic actuation using Arduino Uno and MG90S micro-servos.",
      "Integrated rain and proximity sensors for automated physical triggers.",
    ],
    chips: ["C++", "Arduino", "MG90S Servos"],
  },
];

export const MARQUEE_ITEMS = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "PYTHON",
  "FASTAPI",
  "GEMINI API",
  "LOCAL LLMS",
  "FIREBASE",
  "CLOUDFLARE WORKERS",
  "BLENDER",
  "ARDUINO",
  "TAILWIND CSS",
];
