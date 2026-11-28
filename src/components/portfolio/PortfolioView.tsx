"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import DepthScrollSection from "./DepthScrollSection";
import PortfolioHero from "./PortfolioHero";
import { TopBar } from "./PortfolioSections";

const AboutSection = dynamic(() =>
  import("./PortfolioSections").then((mod) => mod.AboutSection)
);
const SkillsSection = dynamic(() =>
  import("./PortfolioSections").then((mod) => mod.SkillsSection)
);
const ProjectsSection = dynamic(() =>
  import("./PortfolioSections").then((mod) => mod.ProjectsSection)
);
const ContactSection = dynamic(() =>
  import("./PortfolioSections").then((mod) => mod.ContactSection)
);

export default function PortfolioView() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-route]")
    );
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const route = entry.target.getAttribute("data-scroll-route");
            if (route && window.location.pathname !== route) {
              window.history.replaceState(null, "", route);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    targets.forEach((el) => io.observe(el));

    // Smooth-scroll to hash target if navigated from another route
    if (window.location.hash) {
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }

    // When reaching the end of a page/section on wheel down, swiftly bring the next
    // section's top right to the top of the viewport.
    let snapping = false;
    const onWheel = (e: WheelEvent) => {
      if (snapping || e.deltaY <= 15) return;
      const vh = window.innerHeight;

      for (let i = 0; i < targets.length - 1; i++) {
        const cur = targets[i].getBoundingClientRect();
        const next = targets[i + 1].getBoundingClientRect();

        // User is at the bottom of current section and next section's top is entering/below
        if (cur.top <= 40 && cur.bottom <= vh + 70 && next.top > 24 && next.top < vh + 140) {
          e.preventDefault();
          snapping = true;
          targets[i + 1].scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => {
            snapping = false;
          }, 650);
          return;
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      io.disconnect();
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div className="fg-deck" id="home">
      <TopBar />

      <div data-scroll-route="/">
        <PortfolioHero />
      </div>

      <div data-scroll-route="/about">
        <DepthScrollSection zIndex={2}>
          <AboutSection />
        </DepthScrollSection>
      </div>

      <div data-scroll-route="/skills">
        <DepthScrollSection zIndex={3}>
          <SkillsSection />
        </DepthScrollSection>
      </div>

      <div data-scroll-route="/projects">
        <DepthScrollSection zIndex={4}>
          <ProjectsSection />
        </DepthScrollSection>
      </div>

      <div data-scroll-route="/contact">
        <DepthScrollSection zIndex={5} isLast>
          <ContactSection />
        </DepthScrollSection>
      </div>
    </div>
  );
}
