import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  NoiseSVG,
  NoiseOverlay,
  SquareGrid,
  SectionLabel,
  SectionHeading,
  SectionDescription,
} from "@/components/RetroEffects";
import { PostCard } from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Matt Delage",
  description: "Writing on building products and the engineering behind them.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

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
            href="/"
            className="flex items-center gap-2 font-retro text-[1.1rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
          <span className="font-pixel text-[0.5rem] text-[--text-faint]">{"// BLOG"}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative px-6 pt-28 pb-10" style={{ background: "var(--bg-secondary)" }}>
        <SquareGrid />
        <div className="relative max-w-4xl mx-auto">
          <SectionLabel color="#8e7dbe">{"// WRITING"}</SectionLabel>
          <SectionHeading>Blog</SectionHeading>
          <SectionDescription>
            Long-form writing on products I build and the engineering behind them.
          </SectionDescription>
        </div>
      </section>

      {/* Posts */}
      <section className="relative px-6 py-12" style={{ background: "var(--bg-primary)" }}>
        <SquareGrid />
        <div className="relative max-w-4xl mx-auto space-y-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
