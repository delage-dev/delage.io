import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { NoiseSVG, NoiseOverlay, SquareGrid, SectionLabel, PixelDivider } from "@/components/RetroEffects";
import { formatPostDate, type PostMeta } from "@/lib/blog";

export function PostLayout({ meta, children }: { meta: PostMeta; children: ReactNode }) {
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "var(--font-mono)", background: "var(--bg-primary)" }}
    >
      <NoiseSVG />
      <NoiseOverlay />

      {/* Top bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 border-b-2 border-[--border-color] shadow-sm"
        style={{ background: "#f1e3d3ee", backdropFilter: "blur(8px)" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link
            href="/blog"
            className="flex items-center gap-2 font-retro text-[1.1rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors"
          >
            <ArrowLeft size={16} />
            Blog
          </Link>
          <span className="font-pixel text-[0.5rem] text-[--text-faint]">{"// BLOG"}</span>
        </div>
      </div>

      {/* Header */}
      <header className="relative px-6 pt-28 pb-10" style={{ background: "var(--bg-secondary)" }}>
        <SquareGrid />
        <div className="relative max-w-[70ch] mx-auto">
          <SectionLabel color="#8e7dbe">{"// POST"}</SectionLabel>
          <h1
            className="font-pixel text-[0.85rem] sm:text-[1rem] text-[--text-primary] glitch-text mb-4"
            style={{ lineHeight: 1.9 }}
          >
            {meta.title}
          </h1>
          <p className="font-retro text-[1.1rem] text-[--text-faint]">{formatPostDate(meta.date)}</p>
        </div>
      </header>

      {/* Hero image */}
      <div className="relative px-6 pb-10" style={{ background: "var(--bg-secondary)" }}>
        <div className="relative max-w-[70ch] mx-auto">
          <div
            className="border-2 border-[--border-color] overflow-hidden"
            style={{ boxShadow: "6px 6px 0px #8e7dbe30" }}
          >
            <Image
              src={meta.hero}
              alt={meta.title}
              width={1260}
              height={720}
              priority
              className="w-full h-64 sm:h-80 object-cover object-top"
              sizes="(max-width: 768px) 100vw, 70ch"
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <article className="relative px-6 py-12" style={{ background: "var(--bg-primary)" }}>
        <SquareGrid />
        <div className="relative max-w-[70ch] mx-auto">
          {children}
          <PixelDivider />
        </div>
      </article>
    </div>
  );
}
