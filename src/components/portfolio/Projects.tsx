import { PROJECTS } from "./data";
import SectionHeading from "@/components/ui-kit/SectionHeading";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

export default function Projects({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="projects">
      <div className="pf-container">
        <SectionHeading
          as={headingAs}
          kicker="03 · Projects"
          title={
            <>
              Systems I&rsquo;ve <span className="grad">shipped.</span>
            </>
          }
          sub="Flagship builds spanning sovereign AI infrastructure, autonomous agents, real-time web apps and edge inference."
        />
        <div className="projects-list">
          {PROJECTS.map((p) => (
            <SpotlightCard as="article" className="project reveal" key={p.num}>
              <div className="project-num mono">{p.num}</div>
              <div className="project-main">
                <div className="project-badges">
                  {p.badges.map((b) => (
                    <span
                      key={b.label}
                      className={b.gold ? "badge badge-gold" : "badge"}
                    >
                      {b.label}
                    </span>
                  ))}
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="project-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {p.meta ? <div className="project-meta mono">{p.meta}</div> : null}
                <div className="chip-row">
                  {p.chips.map((chip) => (
                    <span className="chip" key={chip}>
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
