import { MARQUEE_ITEMS } from "./data";

export default function Marquee() {
  const strip = MARQUEE_ITEMS.join("  ·  ") + "  ·  ";
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track mono">
        <span>{strip}</span>
        <span>{strip}</span>
      </div>
    </div>
  );
}
