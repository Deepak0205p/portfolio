export const ROLES = [
  "Full Stack Developer",
  "AI & Multi-Agent Engineer",
  "Backend Systems Architect",
];

export const BOOT_LINES: { text: string; dim: boolean }[] = [
  { text: "> initializing sovereign.workbench ...", dim: false },
  { text: "> loading agents: [triage] [planner] [coder] [reviewer] ... 6/6 online", dim: false },
  { text: "> mounting local llm runtime ... gguf ok", dim: false },
  { text: "> rag pipelines ....... connected", dim: false },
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
    title: "Frontend Engineering",
    chips: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Responsive Design",
      "Glassmorphism & Dark UI",
    ],
  },
  {
    index: "02",
    title: "Backend & APIs",
    chips: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Firebase",
      "Server-Side Auth",
    ],
  },
  {
    index: "03",
    title: "AI & Multi-Agent",
    chips: [
      "CrewAI (Multi-Agent)",
      "RAG Pipelines",
      "Google Gemini SDK",
      "llama.cpp / llama-server",
      "GGUF Quantization",
      "PyTorch",
      "Baidu Unlimited-OCR",
    ],
  },
  {
    index: "04",
    title: "DevOps, Linux & Sandboxing",
    chips: [
      "Docker",
      "Linux / WSL 2",
      "Termux CLI",
      "Git & GitHub",
      "Render",
      "n8n Automation",
      "Cloudinary CDN",
    ],
  },
  {
    index: "05",
    title: "Engineering Practices",
    chips: [
      "Problem Solving",
      "System Architecture",
      "Rapid Prototyping",
      "Team Collaboration",
      "Technical Documentation",
    ],
  },
];

export interface Project {
  num: string;
  title: string;
  badges: { label: string; gold?: boolean }[];
  description: string;
  points: string[];
  meta?: string;
  chips: string[];
}

export const PROJECTS: Project[] = [
  {
    num: "P.01",
    title: "Sovereign On-Premise AI Workbench",
    badges: [{ label: "SIH 2026 Nominee", gold: true }, { label: "Enterprise AI" }],
    description:
      "Designed and evaluated an air-gapped, sovereign AI workbench architecture for enterprises bound by strict data-sovereignty rules — no external telemetry, no cloud dependency, full local control.",
    points: [
      "Configured secure Docker sandbox containers for isolated code execution and local model inference.",
      "Built custom RAG pipelines that parse sensitive enterprise documentation with zero outbound traffic.",
    ],
    meta: "Team Hack Busters · Problem Statement SIH26117 (MRPL)",
    chips: ["Python", "Docker", "Local LLMs", "RAG"],
  },
  {
    num: "P.02",
    title: "Multi-Agent Autonomous Coding Assistant",
    badges: [{ label: "Autonomous Orchestration" }, { label: "Developer CLI" }],
    description:
      "A collaborative multi-agent pipeline built with CrewAI, where six parallel agents specialize in triage, planning, coding and QA — shipping code end-to-end with minimal human intervention.",
    points: [
      "Developed automated file-saving tools and self-healing syntax validation routines.",
      "Used high-speed Groq API endpoints for low-latency, multi-step reasoning and continuous code generation.",
    ],
    chips: ["CrewAI", "Groq API", "Python", "CLI Tools"],
  },
  {
    num: "P.03",
    title: "Monogamy Online — Real-Time Chat Platform",
    badges: [{ label: "Full Stack Web App" }, { label: "Real-Time" }],
    description:
      "Engineered a responsive real-time web application with authenticated chat rooms and live messaging streams, from authentication to CDN-backed media delivery.",
    points: [
      "Integrated Firebase Authentication and Firestore for reactive state management and instant message updates.",
      "Added Cloudinary CDN for automated image delivery and optimization; deployed on Render.",
    ],
    chips: ["Next.js", "Firebase", "Tailwind CSS", "Cloudinary", "Render"],
  },
  {
    num: "P.04",
    title: "Edge OCR & Offline Model Server",
    badges: [{ label: "On-Device AI" }, { label: "Mobile Linux" }],
    description:
      "An on-device AI engine for fully offline document parsing on mobile and edge developer setups — a complete local LLM stack running inside a phone.",
    points: [
      "Compiled llama.cpp server binaries inside Termux on Android with optimized hardware-acceleration flags.",
      "Deployed quantized models (Gemma, Qwen, DeepSeek) and Baidu Unlimited-OCR behind lightweight local REST endpoints.",
    ],
    chips: ["llama.cpp", "Termux", "C++", "Baidu OCR"],
  },
];

export const MARQUEE_ITEMS = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "PYTHON",
  "FASTAPI",
  "CREWAI",
  "RAG PIPELINES",
  "DOCKER",
  "LLAMA.CPP",
  "PYTORCH",
  "FIREBASE",
  "N8N",
  "GGUF QUANTIZATION",
  "EDGE AI",
];
