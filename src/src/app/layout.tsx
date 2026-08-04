import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://delage.io"),
  title: "Matt Delage | Software Engineer & Researcher",
  description:
    "Portfolio of Matt Delage — full-stack developer with experience across academia, research labs, and industry. Passionate about distributed systems, machine learning, and building tools people love.",
  keywords: [
    "software engineer",
    "portfolio",
    "full-stack developer",
    "distributed systems",
    "machine learning",
    "React",
    "TypeScript",
    "Go",
    "Rust",
    "Python",
  ],
  openGraph: {
    title: "Matt Delage | Software Engineer & Researcher",
    description:
      "Full-stack developer with experience across academia, research labs, and industry.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
