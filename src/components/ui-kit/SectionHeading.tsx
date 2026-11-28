interface SectionHeadingProps {
  kicker: string;
  title: React.ReactNode;
  sub?: string;
  align?: "left" | "center";
}

/** Standard section header: mono kicker pill + gradient-accent title. */
export default function SectionHeading({
  kicker,
  title,
  sub,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`sec-head reveal ${align === "center" ? "center" : ""}`}>
      <span className="kicker mono">{kicker}</span>
      <h2>{title}</h2>
      {sub ? <p className="sec-sub">{sub}</p> : null}
    </div>
  );
}
