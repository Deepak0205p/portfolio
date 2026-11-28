import { PROJECTS } from "./data";

export default function Projects() {
  return (
    <section id="projects">
      <div className="pf-container">
        <div className="kicker mono reveal">03 &middot; Projects</div>
        <h2 className="reveal">
          Systems I&rsquo;ve <span className="grad">shipped.</span>
        </h2>
        <div className="projects-list">
          {PROJECTS.map((p) => (
            <article className="project glass reveal" key={p.num}>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
