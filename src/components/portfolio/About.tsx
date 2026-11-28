import SectionHeading from "@/components/ui-kit/SectionHeading";
import AboutDossier from "./AboutDossier";

export default function About({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="about">
      <div className="pf-container">
        <SectionHeading
          as={headingAs}
          kicker="01 · About"
          title={
            <>
              Intelligence that runs on <span className="grad">your own terms.</span>
            </>
          }
        />
        <div className="about-grid">
          <div className="about-text">
            <p className="reveal">
              I&rsquo;m a <strong>Full-Stack Developer, AI Systems Engineer</strong>{" "}
              and Founder of <strong>amberflow.space</strong>, building production web
              platforms, self-healing AI proxies, and sovereign local workbenches.
            </p>
            <p className="reveal">
              From shipping live platforms like <strong>nyaybook.com</strong> and{" "}
              <strong>mptabhopal.com</strong> to engineering{" "}
              <strong>API-Healer</strong> and air-gapped Qwen2-VL + PaddleOCR
              pipelines, I build software and hardware systems designed for real-world
              reliability.
            </p>
            <div className="about-interests reveal">
              <span className="chip">Competitive Chess</span>
              <span className="chip">Mountain Trekking</span>
              <span className="chip">3D Modeling (Blender)</span>
              <span className="chip">Cycling</span>
              <span className="chip">Hardware Tinkering</span>
            </div>
          </div>
          <AboutDossier />
        </div>
      </div>
    </section>
  );
}
