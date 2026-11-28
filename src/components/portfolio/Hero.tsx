import { ArrowDown } from "lucide-react";
import TypingRole from "./TypingRole";

export default function Hero() {
  return (
    <section id="hero">
      <div className="pf-container hero-inner">
        <div className="hero-badge reveal">
          <span className="pulse" />
          SIH 2026 Nominee &middot; Team Hack Busters
        </div>
        <h1 className="hero-name reveal">Deepak Singh Patel</h1>
        <TypingRole />
        <p className="hero-tag reveal">
          I build <strong>sovereign on-premise AI workbenches</strong>, multi-agent
          autonomous pipelines and full-stack web applications &mdash; engineered to run
          anywhere, even fully offline.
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
          <div className="stat">
            <span className="stat-num mono">04</span>
            <span className="stat-label">Flagship Projects</span>
          </div>
          <div className="stat">
            <span className="stat-num mono">06</span>
            <span className="stat-label">Agents in One Pipeline</span>
          </div>
          <div className="stat">
            <span className="stat-num mono">100%</span>
            <span className="stat-label">Offline-Capable AI</span>
          </div>
          <div className="stat">
            <span className="stat-num mono">SIH</span>
            <span className="stat-label">2026 Nominee</span>
          </div>
        </div>
      </div>
      <div className="scroll-hint mono" aria-hidden="true">
        scroll
        <span className="scroll-line" />
      </div>
    </section>
  );
}
