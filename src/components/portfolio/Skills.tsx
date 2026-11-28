import { SKILLS } from "./data";
import SectionHeading from "@/components/ui-kit/SectionHeading";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

const SPOT_COLORS = [
  "rgba(139, 92, 246, 0.14)",
  "rgba(34, 211, 238, 0.12)",
  "rgba(217, 70, 239, 0.12)",
  "rgba(251, 191, 36, 0.1)",
  "rgba(139, 92, 246, 0.14)",
];

export default function Skills({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="skills">
      <div className="pf-container">
        <SectionHeading
          as={headingAs}
          kicker="02 · Skills"
          title={
            <>
              The <span className="grad">stack</span> behind the systems.
            </>
          }
          sub="A full-spectrum toolkit, from pixel-accurate frontends to air-gapped AI runtimes."
        />
        <div className="skills-grid">
          {SKILLS.map((cat, i) => (
            <SpotlightCard
              className="skill-card reveal"
              key={cat.index}
              color={SPOT_COLORS[i % SPOT_COLORS.length]}
            >
              <div className="skill-head mono">
                <span className="skill-index">{cat.index}</span> {cat.title}
              </div>
              <div className="chip-row">
                {cat.chips.map((chip) => (
                  <span className="chip" key={chip}>
                    {chip}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
