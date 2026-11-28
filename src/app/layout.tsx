import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-head",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Deepak Singh Patel — Full Stack Developer & AI Engineer",
  description:
    "Portfolio of Deepak Singh Patel — Full Stack Developer, AI & Multi-Agent Engineer from Bhopal, India. SIH 2026 Nominee. Sovereign AI workbenches, multi-agent systems and full-stack web apps.",
  keywords: [
    "Deepak Singh Patel",
    "Full Stack Developer",
    "AI Engineer",
    "Multi-Agent Systems",
    "Three.js",
    "Next.js",
    "SIH 2026",
  ],
  authors: [{ name: "Deepak Singh Patel" }],
  openGraph: {
    title: "Deepak Singh Patel — Full Stack Developer & AI Engineer",
    description:
      "Sovereign AI workbenches, multi-agent systems and full-stack web apps — engineered to run anywhere, even fully offline.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
