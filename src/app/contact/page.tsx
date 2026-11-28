import { ContactSection, TopBar } from "@/components/portfolio/PortfolioSections";

export default function ContactPage() {
  return (
    <div className="fg-deck fg-subpage-mobile">
      <div className="fg-mobile-only-topbar">
        <TopBar />
      </div>
      <main>
        <ContactSection asH1 />
      </main>
    </div>
  );
}
