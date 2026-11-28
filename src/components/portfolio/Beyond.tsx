import SectionHeading from "@/components/ui-kit/SectionHeading";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

const HONORS = [
  {
    icon: "01",
    title: "Smart India Hackathon (SIH) 2026",
    body: (
      <>
        Built and demonstrated the Sovereign AI Workbench prototype for{" "}
        <strong>Problem Statement PS 26117</strong>.
      </>
    ),
  },
  {
    icon: "02",
    title: "Version Beta 9.0 Hackathon (MANIT Bhopal)",
    body: (
      <>
        Competed in a 36-hour collegiate build sprint in October 2026.
      </>
    ),
  },
  {
    icon: "03",
    title: "Founder @ amberflow.space",
    body: (
      <>
        Leading full-stack web development, SEO, video editing, and AI
        automation delivery.
      </>
    ),
  },
];

export default function Beyond({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="beyond">
      <div className="pf-container">
        <SectionHeading
          as={headingAs}
          kicker="04 · Beyond Code"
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
            <h3>B.Tech, Computer Science &amp; Data Science (CSDS)</h3>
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
