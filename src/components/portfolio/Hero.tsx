import { ArrowDown } from "lucide-react";
import TypingRole from "./TypingRole";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

const STATS = [
  { num: "06", label: "Shipped Projects" },
  { num: "02", label: "Live Production Sites" },
  { num: "100%", label: "Offline-Capable AI" },
  { num: "SIH", label: "2026 Prototype" },
];

export default function Hero() {
  return (
    <section id="hero">
      <div className="pf-container hero-inner">
        <h1 className="hero-name reveal">
          Deepak <span className="grad-shimmer">Singh Patel</span>
        </h1>
        <TypingRole />
        <p className="hero-tag reveal">
          Founder of <strong>amberflow.space</strong>. I engineer full-stack web
          platforms, self-healing AI systems, and hardware prototypes.
        </p>
        <div className="hero-cta reveal">
          <a href="#projects" className="btn btn-primary">
            View Projects
            <ArrowDown size={16} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in Touch
          </a>
        </div>
        <div className="hero-stats reveal">
          {STATS.map((s) => (
            <SpotlightCard
              className="stat"
              key={s.label}
              color="rgba(139, 92, 246, 0.12)"
            >
              <span className="stat-num mono">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </SpotlightCard>
          ))}
        </div>
      </div>
      <div className="scroll-hint mono" aria-hidden="true">
        scroll
        <span className="scroll-line" />
      </div>
    </section>
  );
}
