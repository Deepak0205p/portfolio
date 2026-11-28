import { ArrowDown, Sparkles } from "lucide-react";
import TypingRole from "./TypingRole";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

const STATS = [
  { num: "04", label: "Flagship Projects" },
  { num: "06", label: "Agents in One Pipeline" },
  { num: "100%", label: "Offline-Capable AI" },
  { num: "SIH", label: "2026 Nominee" },
];

export default function Hero() {
  return (
    <section id="hero">
      <div className="pf-container hero-inner">
        <div className="hero-badge reveal">
          <Sparkles size={15} />
          SIH 2026 Nominee &middot; Team Hack Busters
        </div>
        <h1 className="hero-name reveal">
          Deepak <span className="grad-shimmer">Singh Patel</span>
        </h1>
        <TypingRole />
        <p className="hero-tag reveal">
          I build <strong>sovereign on-premise AI workbenches</strong>, multi-agent
          autonomous pipelines and full-stack web applications &mdash; engineered to
          run anywhere, even fully offline.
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
