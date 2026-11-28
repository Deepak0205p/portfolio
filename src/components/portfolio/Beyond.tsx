import SectionHeading from "@/components/ui-kit/SectionHeading";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

const HONORS = [
  {
    icon: "01",
    title: "Smart India Hackathon 2026 — Nominee",
    body: (
      <>
        Selected by SOIT RGPV to represent the college in Team{" "}
        <strong>&ldquo;Hack Busters&rdquo;</strong> for Problem Statement SIH26117.
      </>
    ),
  },
  {
    icon: "02",
    title: "Hack Club Community",
    body: (
      <>
        Active participant in developer communities building open-source developer
        tooling and automation.
      </>
    ),
  },
  {
    icon: "03",
    title: "Workflow Automation & Local AI",
    body: (
      <>
        Building self-hosted n8n pipelines and local quantized inference nodes to
        optimize developer workflows.
      </>
    ),
  },
];

export default function Beyond() {
  return (
    <section id="beyond">
      <div className="pf-container">
        <SectionHeading
          kicker="04 \u00b7 Beyond Code"
          title={
            <>
              Honors &amp; <span className="grad">communities.</span>
            </>
          }
        />
        <div className="beyond-grid">
          <div className="honor-list">
            {HONORS.map((h) => (
              <SpotlightCard
                className="honor reveal"
                key={h.icon}
                color="rgba(217, 70, 239, 0.12)"
              >
                <div className="honor-icon mono">{h.icon}</div>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
          <SpotlightCard
            className="edu reveal"
            color="rgba(52, 211, 153, 0.1)"
          >
            <span className="kicker mono">Education</span>
            <h3>B.Tech — Computer Science &amp; Data Science (CSDS)</h3>
            <p className="edu-inst">
              School of Information Technology (SOIT),
              <br />
              Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)
              <br />
              Bhopal, Madhya Pradesh, India
            </p>
            <div className="edu-status mono">
              <span className="pulse pulse-green" /> Ongoing
            </div>
            <div className="edu-course">
              <span className="chip">Data Structures</span>
              <span className="chip">Algorithms</span>
              <span className="chip">Database Systems</span>
              <span className="chip">Data Science</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
