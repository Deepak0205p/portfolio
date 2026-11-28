import { SkillsSection, TopBar } from "@/components/portfolio/PortfolioSections";

export default function SkillsPage() {
  return (
    <div className="fg-deck fg-subpage-mobile">
      <div className="fg-mobile-only-topbar">
        <TopBar />
      </div>
      <main>
        <SkillsSection asH1 />
      </main>
    </div>
  );
}
