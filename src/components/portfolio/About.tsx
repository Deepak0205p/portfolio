import SectionHeading from "@/components/ui-kit/SectionHeading";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

export default function About() {
  return (
    <section id="about">
      <div className="pf-container">
        <SectionHeading
          kicker="01 \u00b7 About"
          title={
            <>
              Intelligence that runs on <span className="grad">your own terms.</span>
            </>
          }
        />
        <div className="about-grid">
          <div className="about-text">
            <p className="reveal">
              I&rsquo;m a Computer Science &amp; Data Science (CSDS) undergraduate at{" "}
              <strong>
                Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal
              </strong>{" "}
              &mdash; with hands-on experience designing and architecting full-stack
              web applications, air-gapped AI workbenches, multi-agent automation
              pipelines and local LLM runtime environments.
            </p>
            <p className="reveal">
              From Docker-sandboxed model inference to a CrewAI pipeline orchestrating
              six parallel agents, I care about systems that are fast, private and
              production-ready. Right now I&rsquo;m going deeper into edge &amp;
              quantized AI optimization and advanced system architecture.
            </p>
            <div className="about-interests reveal">
              <span className="chip">Multi-Agent Systems</span>
              <span className="chip">Edge &amp; Quantized AI</span>
              <span className="chip">Linux &amp; Containerization</span>
              <span className="chip">Cybersecurity Basics</span>
            </div>
          </div>
          <SpotlightCard
            className="terminal reveal"
            color="rgba(34, 211, 238, 0.1)"
            as="div"
          >
            <div className="terminal-head">
              <span className="dot d1" />
              <span className="dot d2" />
              <span className="dot d3" />
              <span className="mono term-title">deepak@sovereign-ai: ~</span>
            </div>
            <pre className="terminal-body mono">
              <span className="t-cmd">{"$ whoami\n"}</span>
              <span className="t-out">{"> csds_undergrad @ RGPV, Bhopal\n\n"}</span>
              <span className="t-cmd">{"$ focus --current\n"}</span>
              <span className="t-cyan">{"> sovereign on-premise ai workbenches\n"}</span>
              <span className="t-cyan">{"> multi-agent autonomous systems\n\n"}</span>
              <span className="t-cmd">{"$ learning\n"}</span>
              <span className="t-out">{"> edge & quantized ai optimization\n"}</span>
              <span className="t-out">{"> advanced system architecture\n\n"}</span>
              <span className="t-cmd">{"$ open_to\n"}</span>
              <span className="t-out">{"> open-source dev tooling \u00b7 ai automation\n"}</span>
              <span className="t-out">{"> full-stack web apps"}</span>
            </pre>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
