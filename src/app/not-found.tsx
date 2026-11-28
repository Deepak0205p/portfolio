import Link from "next/link";

export default function NotFound() {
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
        textAlign: "center",
        padding: "24px",
      }}
    >
      <div className="fg-boxed-title" style={{ marginBottom: "20px" }}>
        404
      </div>
      <h1
        style={{
          fontSize: "20px",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          marginBottom: "10px",
        }}
      >
        Page Not Found
      </h1>
      <p
        style={{
          maxWidth: "440px",
          fontSize: "14.5px",
          lineHeight: 1.7,
          color: "#4a4a4a",
          marginBottom: "28px",
        }}
      >
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="fg-contact-submit" style={{ textDecoration: "none" }}>
        Back Home ↗
      </Link>
    </div>
  );
}
