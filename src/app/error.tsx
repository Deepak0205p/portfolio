"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
        Error
      </div>
      <p
        style={{
          maxWidth: "460px",
          fontSize: "14.5px",
          lineHeight: 1.7,
          color: "#4a4a4a",
          marginBottom: "28px",
        }}
      >
        Something unexpected happened while loading this page. You can retry or
        head back to the home page.
      </p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          type="button"
          onClick={() => reset()}
          className="fg-contact-submit"
        >
          Try Again ↗
        </button>
        <Link
          href="/"
          className="fg-proj-live"
          style={{ padding: "11px 22px", fontSize: "12px" }}
        >
          Back Home ↗
        </Link>
      </div>
    </div>
  );
}
