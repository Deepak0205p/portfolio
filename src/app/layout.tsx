import type { Metadata } from "next";
import { Syne, Poppins } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-head",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DSP - Portfolio",
  description:
    "Portfolio of Deepak Singh Patel, Founder of amberflow.space. Full-stack web platforms, self-healing AI systems, and hardware prototypes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${poppins.variable}`}
    >
      <head>
        {/* Mobile: prevent zoom, enforce layout width */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
