import { AboutSection, TopBar } from "@/components/portfolio/PortfolioSections";

export default function AboutPage() {
  return (
    <div className="fg-deck fg-subpage-mobile">
      <div className="fg-mobile-only-topbar">
        <TopBar />
      </div>
      <main>
        <AboutSection asH1 />
      </main>
    </div>
  );
}
