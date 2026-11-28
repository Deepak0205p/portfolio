"use client";

import { useState } from "react";
import { ShieldCheck, Cpu, GitBranch, HardDrive } from "lucide-react";

const NODES = [
  {
    id: "ingest",
    step: "01",
    title: "Local Ingestion",
    subtitle: "Zero outbound calls",
    icon: HardDrive,
    detail:
      "Sensitive enterprise documents and codebases are parsed on-device using Baidu OCR and local RAG chunking, keeping 100% of data inside the local network.",
    tags: ["PaddleOCR", "Local RAG", "Offline"],
  },
  {
    id: "sandbox",
    step: "02",
    title: "Docker Sandbox",
    subtitle: "Air-gapped execution",
    icon: ShieldCheck,
    detail:
      "Every generated command and model inference runs inside isolated Docker containers with zero external telemetry and strict resource boundaries.",
    tags: ["Docker", "Linux", "Zero Telemetry"],
  },
  {
    id: "agents",
    step: "03",
    title: "6-Agent Crew",
    subtitle: "Autonomous orchestration",
    icon: GitBranch,
    detail:
      "Parallel CrewAI agents handle triage, planning, coding, syntax validation, and QA autonomously with self-healing retry loops.",
    tags: ["CrewAI", "Python", "Self-Healing"],
  },
  {
    id: "edge",
    step: "04",
    title: "Quantized Runtime",
    subtitle: "Workstation to mobile",
    icon: Cpu,
    detail:
      "Compiled llama.cpp and GGUF quantized models (Qwen2-VL, Gemma, DeepSeek) run directly on local GPUs or Android via Termux.",
    tags: ["llama.cpp", "GGUF", "Termux"],
  },
] as const;

export default function AboutDossier() {
  const [selectedId, setSelectedId] = useState<string>(NODES[0].id);
  const active = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  return (
    <div
      className="reveal"
      style={{
        background: "var(--pf-card)",
        border: "1px solid var(--pf-line)",
        borderRadius: "var(--pf-radius)",
        padding: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "14px",
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--pf-text)",
            letterSpacing: "0.04em",
          }}
        >
          HOW I ARCHITECT SYSTEMS
        </span>
        <span
          className="mono"
          style={{ fontSize: "11.5px", color: "var(--pf-muted)" }}
        >
          Click a stage
        </span>
      </div>

      <div
        role="tablist"
        aria-label="System architecture stages"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "10px",
        }}
      >
        {NODES.map((node) => {
          const Icon = node.icon;
          const isSelected = node.id === active.id;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(node.id)}
              style={{
                textAlign: "left",
                padding: "12px 14px",
                borderRadius: "12px",
                cursor: "pointer",
                border: isSelected
                  ? "1px solid #ea580c"
                  : "1px solid var(--pf-line)",
                background: isSelected
                  ? "rgba(234, 88, 12, 0.06)"
                  : "var(--pf-bg)",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: isSelected ? "#c2410c" : "var(--pf-muted)",
                  }}
                >
                  {node.step}
                </span>
                <Icon
                  size={15}
                  aria-hidden="true"
                  style={{
                    color: isSelected ? "#c2410c" : "var(--pf-muted)",
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "var(--pf-text)",
                }}
              >
                {node.title}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  color: "var(--pf-muted)",
                }}
              >
                {node.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        style={{
          marginTop: "14px",
          padding: "16px",
          borderRadius: "12px",
          background: "var(--pf-bg-2)",
          border: "1px solid var(--pf-line)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "8px",
          }}
        >
          <span
            className="mono"
            style={{ fontSize: "12px", fontWeight: 700, color: "#c2410c" }}
          >
            STAGE {active.step}
          </span>
          <span
            style={{ fontSize: "14px", fontWeight: 600, color: "var(--pf-text)" }}
          >
            {active.title}
          </span>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: "13.5px",
            lineHeight: 1.6,
            color: "var(--pf-muted)",
          }}
        >
          {active.detail}
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginTop: "12px",
          }}
        >
          {active.tags.map((tag) => (
            <span
              key={tag}
              className="mono"
              style={{
                fontSize: "11.5px",
                padding: "3px 9px",
                borderRadius: "6px",
                background: "#ffffff",
                border: "1px solid var(--pf-line)",
                color: "var(--pf-text)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
