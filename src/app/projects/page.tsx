import { ProjectsSection, TopBar } from "@/components/portfolio/PortfolioSections";

export default function ProjectsPage() {
  return (
    <div className="fg-deck fg-subpage-mobile">
      <div className="fg-mobile-only-topbar">
        <TopBar />
      </div>
      <main>
        <ProjectsSection asH1 />
      </main>
    </div>
  );
}
