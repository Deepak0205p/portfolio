import { SKILLS } from "./data";

export default function Skills() {
  return (
    <section id="skills">
      <div className="pf-container">
        <div className="kicker mono reveal">02 &middot; Skills</div>
        <h2 className="reveal">
          The <span className="grad">stack</span> behind the systems.
        </h2>
        <div className="skills-grid">
          {SKILLS.map((cat) => (
            <div className="glass skill-card reveal" key={cat.index}>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
