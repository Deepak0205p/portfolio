export default function Loading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f7f7f7",
        color: "#111111",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "18px",
        padding: "24px",
      }}
    >
      <div
        style={{
          border: "3px solid #111111",
          padding: "12px 28px",
          fontFamily: "var(--font-head), sans-serif",
          fontSize: "14px",
          fontWeight: 800,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
        }}
      >
        Loading
      </div>
      <div
        style={{
          width: "140px",
          height: "2px",
          background: "#e0e0e0",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "50%",
            height: "100%",
            background: "#111111",
            animation: "fg-marquee 1.1s ease-in-out infinite alternate",
          }}
        />
      </div>
    </div>
  );
}
