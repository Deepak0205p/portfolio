import { MARQUEE_ITEMS } from "./data";

export default function Marquee() {
  const strip = MARQUEE_ITEMS.join("  \u00B7  ") + "  \u00B7  ";
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track mono">
        <span>{strip}</span>
        <span>{strip}</span>
      </div>
    </div>
  );
}
