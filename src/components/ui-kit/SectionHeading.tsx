interface SectionHeadingProps {
  kicker: string;
  title: React.ReactNode;
  sub?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

/** Standard section header: mono kicker pill + gradient-accent title. */
export default function SectionHeading({
  kicker,
  title,
  sub,
  align = "left",
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={`sec-head reveal ${align === "center" ? "center" : ""}`}>
      <Tag>{title}</Tag>
      {sub ? <p className="sec-sub">{sub}</p> : null}
    </div>
  );
}
