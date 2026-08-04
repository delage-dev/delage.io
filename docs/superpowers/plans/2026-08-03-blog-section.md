# Blog Section + RNDV Post Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an MDX-powered blog system (`/blog` index + `/blog/[slug]` pages) to delage.io and ship its first post: a long-form RNDV product story + technical deep-dive.

**Architecture:** Posts are `.mdx` files with YAML frontmatter under `src/src/content/blog/`. A small server-only lib (`lib/blog.ts`) reads frontmatter with `gray-matter` for the index and static params; post bodies are statically imported MDX modules mapped in an explicit slug registry (no dynamic-import magic, works under Turbopack and webpack). Typography is themed via `mdx-components.tsx` using the site's existing retro tokens. Everything statically generated — no runtime filesystem reads in rendered pages beyond build time.

**Tech Stack:** Next.js 16 (App Router, Turbopack), Tailwind v4 tokens via CSS vars, `@next/mdx` + `@mdx-js/loader` + `@mdx-js/react` + `@types/mdx`, `gray-matter`, `remark-frontmatter`, `motion`, `lucide-react`.

## Global Constraints

- **Repo/paths:** The site repo is `/Users/mattdelage/delage.io`; the Next app root is `/Users/mattdelage/delage.io/src` (so app code lives at `src/src/...`). All `npm` commands run from `/Users/mattdelage/delage.io/src`.
- **Branch:** Work on branch `blog-section` created from `courses-page` (created in place, NOT a worktree — the working tree carries the user's intentional uncommitted changes). Do not touch `main`.
- **Preserve uncommitted user work:** `src/next.config.ts` has an uncommitted `output: "standalone"` change and there are untracked files (`src/Dockerfile`, `src/.dockerignore`, resume files). Never revert, stash, or commit the untracked files. When committing `next.config.ts` in Task 1, the standalone line rides along — that is intended; note it in the commit message.
- **New dependencies allowed (exactly these):** `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `gray-matter`, `remark-frontmatter`, and dev-dep `@types/mdx`. Nothing else.
- **Styling:** only existing design tokens/utilities (`--bg-*`, `--text-*`, `--border-*`, palette hexes, `font-pixel`/`font-retro`/`font-mono`, 2px borders, offset shadows). No new fonts, no Tailwind config changes.
- **Content-safety (post text):** must NOT contain: Supabase project URL or any keys, edge-function names tied to security behavior, App Review credentials, pricing figures, security-audit/vulnerability details, collaborator names or titles ("CTO" is banned; "cofounder" only if a bio line absolutely needs it). Allowed: stack names, deep architecture detail, clubrndv.com link, App Store screenshots, "under App Store review at the time of writing".
- **No test framework exists in this repo and none is added.** Verification = `npm run build` (static generation exercises frontmatter parsing, MDX compile, and both routes) + `npm run lint` + rendered-page checks via dev server curl.
- **Frontmatter shape (all posts):** `title` (string), `date` (ISO `YYYY-MM-DD` string), `summary` (string), `hero` (public path string), `published` (boolean). Unpublished posts are excluded from the index and from static params.

---

### Task 1: Branch, MDX pipeline, and content lib

**Files:**
- Modify: `src/next.config.ts`
- Modify: `src/package.json` (via npm install)
- Create: `src/src/content/blog/rndv.mdx` (stub — full content in Task 4)
- Create: `src/src/lib/blog.ts`
- Create: `src/src/mdx-components.tsx` (minimal — themed mapping lands in Task 3)

**Interfaces:**
- Produces: `getAllPosts(): PostMeta[]`, `getPostMeta(slug: string): PostMeta | null`, `formatPostDate(iso: string): string`, `type PostMeta = { slug: string; title: string; date: string; summary: string; hero: string; published: boolean }` — consumed by Tasks 2 and 3. MDX modules importable as `@/content/blog/<slug>.mdx`.

- [ ] **Step 1: Create the branch**

```bash
cd /Users/mattdelage/delage.io && git checkout -b blog-section
```

- [ ] **Step 2: Install dependencies**

```bash
cd /Users/mattdelage/delage.io/src && npm install @next/mdx @mdx-js/loader @mdx-js/react gray-matter remark-frontmatter && npm install -D @types/mdx
```

- [ ] **Step 3: Wire MDX into next.config.ts**

Replace the full contents of `src/next.config.ts` with (keeps the existing `output: "standalone"`):

```ts
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "standalone",
};

const withMDX = createMDX({
  options: {
    // String form (not imported function) so the config stays serializable for Turbopack.
    remarkPlugins: [["remark-frontmatter"]],
  },
});

export default withMDX(nextConfig);
```

- [ ] **Step 4: Create the stub post with real frontmatter**

Create `src/src/content/blog/rndv.mdx`:

```mdx
---
title: "Building RNDV: a live social layer on real-world places"
date: "2026-08-03"
summary: "The product thinking and engineering behind RNDV — an iOS members app where you go on the air at a venue and friends join you in the real world."
hero: "/blog/rndv/01-map.png"
published: true
---

Stub body. Replaced with the full post in Task 4.
```

- [ ] **Step 5: Create the content lib**

Create `src/src/lib/blog.ts`:

```ts
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO YYYY-MM-DD
  summary: string;
  hero: string; // path under /public
  published: boolean;
};

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readMeta(f.replace(/\.mdx$/, "")))
    .filter((p): p is PostMeta => p !== null && p.published)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostMeta(slug: string): PostMeta | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return readMeta(slug);
}

export function formatPostDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d
    .toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    .toUpperCase();
}

function readMeta(slug: string): PostMeta | null {
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data } = matter(fs.readFileSync(file, "utf8"));
  return {
    slug,
    title: String(data.title ?? ""),
    date: String(data.date ?? ""),
    summary: String(data.summary ?? ""),
    hero: String(data.hero ?? ""),
    published: Boolean(data.published),
  };
}
```

- [ ] **Step 6: Create minimal mdx-components.tsx**

Create `src/src/mdx-components.tsx` (Next requires this file to exist for MDX in the App Router; the themed mapping arrives in Task 3):

```tsx
import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components };
}
```

- [ ] **Step 7: Verify the lib and MDX compile**

```bash
cd /Users/mattdelage/delage.io/src && npx tsx --eval "import { getAllPosts, getPostMeta } from './src/lib/blog'; console.log(JSON.stringify(getAllPosts())); console.log(getPostMeta('../etc/passwd'));" 2>/dev/null || node --experimental-strip-types --eval "const { getAllPosts, getPostMeta } = require('./src/lib/blog.ts'); console.log(JSON.stringify(getAllPosts())); console.log(getPostMeta('../etc/passwd'));"
```

Expected: a JSON array with one entry (`slug: "rndv"`, `published: true`) and `null` for the traversal slug. If neither runner works in this environment, skip — the build in Step 8 exercises the same code.

- [ ] **Step 8: Verify build passes**

```bash
cd /Users/mattdelage/delage.io/src && npm run build
```

Expected: build succeeds (no routes consume the lib yet — this verifies config + deps + MDX loader don't break the existing site).

- [ ] **Step 9: Commit**

```bash
cd /Users/mattdelage/delage.io && git add src/package.json src/package-lock.json src/next.config.ts src/src/content/blog/rndv.mdx src/src/lib/blog.ts src/src/mdx-components.tsx && git commit -m "feat(blog): MDX pipeline, content lib, post stub

next.config.ts also picks up the pre-existing standalone output setting."
```

---

### Task 2: Shared Lightbox + blog components

**Files:**
- Create: `src/src/components/Lightbox.tsx` (extracted from coursework page)
- Modify: `src/src/app/coursework/page.tsx` (delete local Lightbox, import shared one)
- Create: `src/src/components/blog/Figure.tsx`
- Create: `src/src/components/blog/Callout.tsx`
- Create: `src/src/components/blog/PostCard.tsx`

**Interfaces:**
- Consumes: `PostMeta`, `formatPostDate` from `@/lib/blog` (Task 1).
- Produces: `Lightbox({ src, alt, caption, onClose })` (client); `Figure({ src, alt, caption?, wide? })` (client); `Callout({ children, color? })`; `PostCard({ post: PostMeta })`. Tasks 3–4 rely on these exact names/props.

- [ ] **Step 1: Extract Lightbox to a shared component**

Create `src/src/components/Lightbox.tsx` — move the `Lightbox` function currently defined at the top of `src/src/app/coursework/page.tsx` (lines ~20–66) verbatim, with `"use client"`, imports, and `export`:

```tsx
"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function Lightbox({
  src,
  alt,
  caption,
  onClose,
}: {
  src: string;
  alt: string;
  caption: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2a243899] backdrop-blur-sm cursor-pointer"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative max-w-[90vw] max-h-[90vh] cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="max-w-full max-h-[80vh] object-contain border-2 border-[--border-color]"
          style={{ background: "var(--bg-card)" }}
        />
        <p className="font-retro text-[1.1rem] text-[--almond-cream] text-center mt-3 max-w-lg mx-auto">
          {caption}
        </p>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 border-2 border-[--border-color] bg-[--bg-card] font-pixel text-[0.5rem] text-[--text-primary] hover:bg-[--old-rose] hover:text-[--almond-cream] transition-colors cursor-pointer flex items-center justify-center"
        >
          X
        </button>
      </motion.div>
    </motion.div>
  );
}
```

In `src/src/app/coursework/page.tsx`: delete the local `Lightbox` function (and its now-unused imports if any become unused — `motion` is still used elsewhere in the file, keep it) and add `import { Lightbox } from "@/components/Lightbox";`.

- [ ] **Step 2: Create Figure**

Create `src/src/components/blog/Figure.tsx`. Default is narrow + centered (tall iPhone screenshots must not go full-width); `wide` opts into full column width:

```tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import { Lightbox } from "@/components/Lightbox";

export function Figure({
  src,
  alt,
  caption,
  wide = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <figure className={`my-8 mx-auto ${wide ? "" : "max-w-[280px] sm:max-w-[320px]"}`}>
        <div
          className="border-2 border-[--border-color] cursor-pointer group overflow-hidden"
          style={{ boxShadow: "4px 4px 0px #8e7dbe30", background: "var(--bg-card)" }}
          onClick={() => setOpen(true)}
        >
          <Image
            src={src}
            alt={alt}
            width={wide ? 1200 : 640}
            height={wide ? 800 : 1390}
            className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
            sizes={wide ? "(max-width: 768px) 100vw, 65ch" : "320px"}
          />
        </div>
        {caption && (
          <figcaption
            className="font-retro text-[0.95rem] text-[--text-faint] mt-2 text-center"
            style={{ lineHeight: 1.4 }}
          >
            {caption}
          </figcaption>
        )}
      </figure>
      <AnimatePresence>
        {open && (
          <Lightbox src={src} alt={alt} caption={caption ?? alt} onClose={() => setOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
```

- [ ] **Step 3: Create Callout**

Create `src/src/components/blog/Callout.tsx` (server-compatible, mirrors the coursework "outcome box" treatment):

```tsx
import type { ReactNode } from "react";

export function Callout({
  children,
  color = "#99c1b9",
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <div
      className="px-4 py-3 border-2 my-6"
      style={{ borderColor: color + "40", background: color + "15" }}
    >
      <div className="font-retro text-[1.15rem] text-[--text-muted]" style={{ lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create PostCard**

Create `src/src/components/blog/PostCard.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";
import { formatPostDate, type PostMeta } from "@/lib/blog";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block border-2 border-[--border-color] hover:border-[--text-ghost] transition-all group"
      style={{ background: "var(--bg-card)", boxShadow: "4px 4px 0px #8e7dbe30" }}
    >
      <div className="md:grid md:grid-cols-[38%_1fr]">
        <div className="relative overflow-hidden border-b-2 md:border-b-0 md:border-r-2 border-[--border-color] bg-[--bg-primary]">
          <Image
            src={post.hero}
            alt={post.title}
            width={640}
            height={480}
            className="w-full h-48 md:h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 38vw"
          />
        </div>
        <div className="p-5 md:p-6">
          <p className="font-retro text-[1rem] text-[--text-faint] mb-2">{formatPostDate(post.date)}</p>
          <h2 className="font-pixel text-[0.6rem] text-[--text-primary] mb-3" style={{ lineHeight: 1.8 }}>
            {post.title}
          </h2>
          <p className="font-retro text-[1.1rem] text-[--text-muted]" style={{ lineHeight: 1.5 }}>
            {post.summary}
          </p>
          <p className="font-pixel text-[0.45rem] text-[--soft-periwinkle] mt-4">READ POST →</p>
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 5: Verify build (coursework page must still compile with extracted Lightbox)**

```bash
cd /Users/mattdelage/delage.io/src && npm run build
```

Expected: PASS. If it fails on unused imports in `coursework/page.tsx`, remove exactly the now-unused ones.

- [ ] **Step 6: Commit**

```bash
cd /Users/mattdelage/delage.io && git add src/src/components/Lightbox.tsx src/src/components/blog/ src/src/app/coursework/page.tsx && git commit -m "feat(blog): shared Lightbox + Figure/Callout/PostCard components"
```

---

### Task 3: Themed MDX typography, blog routes, nav link

**Files:**
- Modify: `src/src/mdx-components.tsx` (full typography mapping)
- Create: `src/src/components/blog/PostLayout.tsx`
- Create: `src/src/app/blog/page.tsx`
- Create: `src/src/app/blog/[slug]/page.tsx`
- Modify: `src/src/data/siteData.ts` (navLinks)

**Interfaces:**
- Consumes: `getAllPosts`, `getPostMeta`, `formatPostDate`, `PostMeta` (Task 1); `Figure`, `Callout`, `PostCard` (Task 2); `NoiseSVG`, `NoiseOverlay`, `SquareGrid`, `SectionLabel`, `SectionHeading`, `SectionDescription`, `PixelDivider` from `@/components/RetroEffects`.
- Produces: routes `/blog` and `/blog/[slug]`; `PostLayout({ meta: PostMeta, children })`. MDX bodies may use `<Figure />` and `<Callout />` without imports (provided via mdx-components).

- [ ] **Step 1: Full typography mapping**

Replace `src/src/mdx-components.tsx` with:

```tsx
import type { MDXComponents } from "mdx/types";
import { Figure } from "@/components/blog/Figure";
import { Callout } from "@/components/blog/Callout";
import { PixelDivider } from "@/components/RetroEffects";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => (
      <h2
        className="font-pixel text-[0.7rem] text-[--text-primary] mt-14 mb-5"
        style={{ lineHeight: 1.9 }}
        {...props}
      />
    ),
    h3: (props) => (
      <h3
        className="font-pixel text-[0.55rem] text-[--text-primary] mt-10 mb-4"
        style={{ lineHeight: 1.9 }}
        {...props}
      />
    ),
    p: (props) => (
      <p
        className="font-mono text-[0.82rem] mb-5"
        style={{ lineHeight: 1.85, color: "rgba(42, 36, 56, 0.82)" }}
        {...props}
      />
    ),
    a: (props) => (
      <a
        className="text-[--soft-periwinkle] underline underline-offset-4 hover:text-[--old-rose] transition-colors"
        {...props}
      />
    ),
    ul: (props) => <ul className="mb-5 space-y-2 pl-1" {...props} />,
    ol: (props) => <ol className="mb-5 space-y-2 pl-6 list-decimal" {...props} />,
    li: (props) => (
      <li
        className="font-mono text-[0.82rem] flex items-start gap-2 before:content-['>'] before:font-retro before:text-[--text-ghost] before:shrink-0 [ol_&]:before:content-none [ol_&]:block"
        style={{ lineHeight: 1.75, color: "rgba(42, 36, 56, 0.82)" }}
        {...props}
      />
    ),
    blockquote: (props) => (
      <blockquote
        className="border-l-4 border-[--soft-periwinkle] pl-4 my-6 font-retro text-[1.25rem] text-[--text-muted]"
        style={{ lineHeight: 1.6 }}
        {...props}
      />
    ),
    pre: (props) => (
      <pre
        className="border-2 border-[--border-color] p-4 my-6 overflow-x-auto font-mono text-[0.72rem]"
        style={{ background: "var(--bg-card)", lineHeight: 1.7 }}
        {...props}
      />
    ),
    code: (props) => (
      <code
        className="font-mono text-[0.78em] px-1 py-0.5 border border-[--border-light]"
        style={{ background: "var(--bg-card)" }}
        {...props}
      />
    ),
    hr: () => <PixelDivider />,
    strong: (props) => <strong className="font-bold text-[--text-primary]" {...props} />,
    Figure,
    Callout,
    ...components,
  };
}
```

Note: `pre > code` will inherit the inline-code border; if it looks doubled in the dev check (Step 6), change `code` to detect nesting is NOT possible server-side — instead style via CSS: add `pre code { border: none; background: transparent; padding: 0; font-size: inherit; }` to `globals.css` (append under a `/* ─── Blog ─── */` comment). Do this preemptively.

- [ ] **Step 2: Create PostLayout**

Create `src/src/components/blog/PostLayout.tsx`:

```tsx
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
```

- [ ] **Step 3: Create the blog index page**

Create `src/src/app/blog/page.tsx`:

```tsx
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
```

- [ ] **Step 4: Create the post page**

Create `src/src/app/blog/[slug]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { getAllPosts, getPostMeta } from "@/lib/blog";
import { PostLayout } from "@/components/blog/PostLayout";
import Rndv from "@/content/blog/rndv.mdx";

// Explicit slug → component registry. Static imports keep this compatible with
// both Turbopack and webpack. Adding a post = one MDX file + one line here.
const registry: Record<string, ComponentType> = {
  rndv: Rndv,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) return {};
  return {
    title: `${meta.title} | Matt Delage`,
    description: meta.summary,
    openGraph: {
      title: meta.title,
      description: meta.summary,
      images: [meta.hero],
      type: "article",
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  const Post = registry[slug];
  if (!meta || !Post) notFound();

  return (
    <PostLayout meta={meta}>
      <Post />
    </PostLayout>
  );
}
```

- [ ] **Step 5: Add Blog to the nav**

In `src/src/data/siteData.ts`, change `navLinks` to:

```ts
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Coursework", href: "/coursework" },
  { label: "Blog", href: "/blog" },
] as const;
```

(The Navbar already renders `/`-prefixed hrefs as `Link`s — no Navbar change.)

- [ ] **Step 6: Verify routes render**

The hero image doesn't exist yet (arrives in Task 4) — `next/image` renders a broken image but does not fail the build; ignore the missing image in this check.

```bash
cd /Users/mattdelage/delage.io/src && npm run build && (npm run start &) && sleep 4 && curl -s http://localhost:3000/blog | grep -o "Building RNDV[^<]*" | head -1 && curl -s http://localhost:3000/blog/rndv | grep -o "Stub body[^<]*" | head -1 && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/blog/nope && kill %1
```

Expected: the post title from the index, "Stub body…" from the post page, and `404` for the unknown slug.

- [ ] **Step 7: Commit**

```bash
cd /Users/mattdelage/delage.io && git add src/src/mdx-components.tsx src/src/components/blog/PostLayout.tsx src/src/app/blog/ src/src/data/siteData.ts src/src/app/globals.css && git commit -m "feat(blog): themed MDX typography, /blog index, /blog/[slug] route, nav link"
```

---

### Task 4: Post assets + full RNDV post content

**Files:**
- Create: `src/public/blog/rndv/01-map.png`, `02-join.png`, `03-onair.png`, `04-scheduled.png`, `07-dm.png` (downscaled copies from the RNDV repo)
- Modify: `src/src/content/blog/rndv.mdx` (full post body)

**Interfaces:**
- Consumes: `Figure`/`Callout` via mdx-components (no imports needed in MDX).

- [ ] **Step 1: Copy and downscale screenshots**

```bash
mkdir -p /Users/mattdelage/delage.io/src/public/blog/rndv && for f in 01-map 02-join 03-onair 04-scheduled 07-dm; do sips --resampleWidth 800 /Users/mattdelage/RNDV/screenshots/store-6.9in-1260x2736/$f.png --out /Users/mattdelage/delage.io/src/public/blog/rndv/$f.png; done && ls -la /Users/mattdelage/delage.io/src/public/blog/rndv/
```

Expected: five PNGs, each well under 1MB.

- [ ] **Step 2: Write the full post**

Replace the body of `src/src/content/blog/rndv.mdx` (keep the frontmatter from Task 1 exactly as is) with the following content — verbatim. MDX pitfall notes for any future edits: never use raw `{` `}` or `<` in prose (MDX parses them); keep such characters inside backticks or code fences.

```mdx
Social apps are very good at showing you what already happened. The dinner was last night; the photo shows up today; you comment "we should hang soon" and nobody follows up. RNDV is an iOS app built around the opposite idea: what's happening *right now*, and the fact that you could just… go.

Here's the loop. You sit down at a café and go **on the air** — you pick the venue, what you're doing, and who can see it. Your friends see a pin on a live map: you, at a real place, open to company. Joining is one tap. Now two of you are on the air at the same spot, and that's not a post with a comment thread — it's a rendezvous happening in the physical world.

<Figure src="/blog/rndv/01-map.png" alt="RNDV map screen showing live pins at venues" caption="The live map. Every pin is a person on the air at a real venue, right now." />

We say "on the air" instead of "going live" deliberately. It borrows from broadcast radio: warm, temporary, and unmistakably opt-in. When you leave, you go off the air, and the signal stops. Nothing about your presence is ambient or passive — the app never shares your location because you forgot to turn something off.

## A rendezvous has no owner

The single decision that shaped the whole system: **a rendezvous is a shared object with members, not an event with a host.**

Most social coordination tools inherit the calendar-event model — someone creates it, owns it, invites people, and can cancel it out from under everyone. We threw that out. In RNDV, the person who started a rendezvous gets a label ("originator") and zero privileges. When they leave, only their own presence ends. The rendezvous lives as long as *anyone* is still on the air at that venue, and dies naturally when the last person leaves.

That one choice deleted entire categories of features before they could exist: no host controls, no ownership transfer or "handoff" flows, no kick-and-approve machinery, no orphaned events when the creator flakes. It also dictated the data model, which turned out to be the most load-bearing thing in the app.

<Figure src="/blog/rndv/02-join.png" alt="Joining a rendezvous in one tap" caption="Joining is one tap — your own presence, stamped with the shared rendezvous identity." />

## Three product rules that became architecture

**1. Location sharing is never automatic.** You can schedule a rendezvous for later, and the app will notice when you arrive at the venue — but it will never flip you on the air by itself. It asks. Even the reminder cadence is gated on a geofence: prompts fire only while you're physically at the venue, and walking away cancels them. Going on the air is a safety-relevant act, so it's always an explicit tap. This stance shows up everywhere in the code as a bright line: the server may auto-*end* things, but nothing may auto-*share*.

**2. Visibility is union-of-friends.** A private rendezvous is visible to the friends of *any* member — not just the friends of whoever started it. If your friend joins a rendezvous started by a stranger, you can now see it, because your path into it is your friend. That's the socially correct rule, and it's impossible to enforce honestly with client-side filtering. It has to live in the database (more below).

**3. Membership is derived, not stored.** There is no members table. Every person's presence is a row, and rows that share a rendezvous identity — a single `rndv_id` — *are* the rendezvous. Starting fresh mints a new id; joining copies the target's id onto your own new row. "Who's here" is a query, not a synchronized list, so there's no join table to drift out of sync, ever.

## The stack

The app is native SwiftUI on iOS 18, built on the `@Observable` macro pattern. The backend is Supabase — which really means **Postgres, taken seriously**: row-level security policies as the authorization boundary, database functions and triggers for invariants, `pg_cron` for server-side sweeps, realtime change feeds for the live map, and Deno edge functions for the few things that need server-side secrets (push delivery, receipt verification, content moderation). The map is MapLibre with hand-authored styles, presence gets a lock-screen Live Activity via ActivityKit, pushes go through APNs, and membership runs on StoreKit 2.

A backend that is "just Postgres" sounds like a shortcut. Configured this way it's the opposite: the client is treated as an untrusted renderer, and every row it can read is a row policy said it could read. The rest of this post is four places where that philosophy — and the product rules above — turned into real engineering.

## Deep dive 1: visibility as row-level security

Union-of-friends visibility means the question "can this user see this rendezvous?" depends on the *entire membership* of the rendezvous, which changes in real time as people join and leave.

The naive implementation fetches everything and filters on the client. That's not privacy — that's shipping everyone's location to every phone and asking the UI to be polite. Instead, the rule lives in Postgres row-level security: a policy on the presence table calls a helper that checks whether the viewing user is friends with at least one member sharing the row's `rndv_id`. If not, the row is simply not in the result set. The client can't leak what it never receives, and every surface — map pins, deep links, chat invite previews — inherits the same rule automatically, because there is exactly one place the rule exists.

Two hard-won lessons from running RLS as the security boundary:

- **Policy performance is a real discipline.** A function like `auth.uid()` called bare inside a policy gets re-evaluated *per row*; wrapped in a subselect, Postgres hoists it to a once-per-statement init plan. The predicate's truth is identical — the scan cost is not, and at map scale the difference is visible. We learned to treat this as a convention with an automated lint sweep, because it regressed every single time someone added policies from memory.
- **Derived membership makes the policy honest.** Because membership *is* the set of rows sharing an id, the policy's subquery is always current. There's no cached member list to invalidate when someone leaves.

## Deep dive 2: geofencing and the exit-grace window

A presence should end when you actually leave the venue. GPS disagrees: sitting at a table indoors, your reported position can wander across the street and back.

The first half of the answer is category-based radii. A café or bar gets a tight ~100m geofence; a museum or gym gets 250m; a stadium 750m; a park, beach, or airport 1500m — plus a small fixed buffer on the exit gate to absorb jitter (iOS circular regions already have built-in hysteresis, so the buffer only needs to cover noise, not indecision).

The second half is refusing to make exits instant. Crossing the fence starts a **five-minute grace window**, not an ending. You get a local notification — *did you leave?* — with two buttons: still here, or end it. Walk back in and the grace cancels silently. The moment grace starts is persisted on the presence row itself, so if iOS kills the app mid-window, relaunch recovers the countdown instead of leaving a ghost pin on your friends' maps. While grace is running, the lock-screen Live Activity flips from "ON THE AIR" to "STEPPED AWAY" with a countdown — same information, honest state.

<Figure src="/blog/rndv/03-onair.png" alt="On the air screen with live session controls" caption="On the air: session controls, optional auto-end timer, and the people who joined you." />

And the asymmetry rule from earlier holds here: an expired timer or a completed grace window may auto-*end* your presence (a cron job on the server backstops the client, so a dead phone can't stay on the air forever) — but nothing in this entire subsystem can auto-*start* one.

## Deep dive 3: making the map survive hundreds of live presences

The first version of the map did what first versions do: every realtime event triggered a refetch of everything, and every refetch tore down every annotation and rebuilt it. Fine with ten pins. At a few hundred concurrent presences it was a slideshow — refetch storms, pulse animations resetting mid-beat, the camera stuttering through clusters.

The overhaul had four parts:

1. **Annotation identity.** Every pin and cluster gets a content-fingerprint identity. A reconciler diffs the current annotation set against the desired one and applies only the add/remove delta. An annotation whose identity didn't change is *never touched* — its running animations just keep running. Views are dequeued and reused instead of allocating fresh view hierarchy per pin per update.
2. **Realtime deltas, not refetches.** A change event from the database patches the corresponding row in memory — insert, update, or remove — through a small pure decision layer, then coalesces into one UI pass. Full refetches are reserved for genuinely full-refetch moments: app launch, a socket that actually dropped while backgrounded, and a periodic safety-net reconcile.
3. **Viewport-bounded queries.** The map fetches what the camera can see (plus margin), capped, via database RPCs — with one exception baked in: your *own* rows always come back regardless of where the camera is, because your own presence drives timers and geofences, not just pixels.
4. **A cold-start snapshot.** The last known map state is cached on disk and painted synchronously at launch — expired presences stripped first — then the live fetch replaces it. Stale-while-revalidate, applied to a map.

The result holds up at hundreds of concurrent presences on mid-tier hardware, with a documented escape hatch (GPU symbol layers) we haven't needed yet.

## Deep dive 4: one push pipeline, one definition of "unread"

Every push notification in the app — friend requests, messages, "your friend just went on the air" — flows through a single server function with a per-recipient pipeline: block-pair check, then the recipient's per-type preferences, then per-thread mutes, then badge computation, then APNs delivery. Fan-out for a group or friends-of-member push resolves server-side, so a phone that gets backgrounded mid-send can't half-deliver an announcement.

The subtle bug worth sharing is the app icon badge. The badge number is set from two places by design: the push payload sets it from the server, and the client sets it when you read things in-app. Maintain two definitions of "unread" and they *will* disagree — that's how apps end up with a badge stuck at 1 forever. The fix was structural: one SQL function is the single definition of total-unread, and **both** writers call it. The server reads it for the push payload's badge; the client calls the same RPC before setting the local badge. They cannot disagree, by construction rather than by discipline.

<Figure src="/blog/rndv/07-dm.png" alt="Direct message thread with a rendezvous invite pill" caption="Chat threads carry live invite pills that resolve their state — on the air, ended, cancelled — even after the underlying rendezvous is no longer visible to you." />

Mute semantics got the same single-definition treatment: muting a thread means *silence, not hide*. A muted thread sends no pushes, but it still counts as unread and still shows its badge in-app. One row in one table, checked in exactly one place in the delivery pipeline.

## What shipped

It would have been easy to stop at the demo: map, pins, chat, done. What actually shipped is a production system, and most of the work lives in the unglamorous layer that makes an app shippable rather than showable:

- **A content moderation pipeline** — user-generated media goes through a server-side write proxy and moderation verdict before it can become publicly visible, with quarantine storage in between.
- **Real account deletion** — an in-app flow that cascades through every table that references the user, purges storage, and removes the auth record, in one transaction.
- **A migrations discipline** — every schema change is a versioned SQL migration with conventions (and automated tests for the policies that carry the privacy model).
- **Subscription infrastructure** — server-verified StoreKit receipts and App Store server notifications drive a server-owned entitlement flag; the client can render membership state but never grant it.
- **The long tail** — push token hygiene, CDN cache-control for media egress, crash triage, CI, a screenshot pipeline for the App Store listing.

RNDV is **under App Store review at the time of writing**. If the idea of a map where your friends are findable in the real world appeals to you, you can follow along at [clubrndv.com](https://clubrndv.com).

---

*Written as the technical half of a two-person bootstrapped build. Opinions on Postgres are my own and strongly held.*
```

- [ ] **Step 3: Content-safety check**

Run against the final MDX file; every grep must return nothing:

```bash
cd /Users/mattdelage/delage.io/src/src/content/blog && grep -niE "supabase\.co|juqxmsuqsplilufxldwj|eyJ|sb_publishable|send-push|publish-content|validate-storekit|apple-server-notifications|delete-account|generate-bio|12\.99|\\\$99|appreview@|9JQ7ATGMMP|CTO|James" rndv.mdx; echo "exit code $? (want 1 = no matches)"
```

Expected: `exit code 1`.

- [ ] **Step 4: Verify the full post renders**

```bash
cd /Users/mattdelage/delage.io/src && npm run build && (npm run start &) && sleep 4 && curl -s http://localhost:3000/blog/rndv | grep -c "Deep dive" && curl -s http://localhost:3000/blog/rndv | grep -o "under App Store review[^<]*" && kill %1
```

Expected: a count ≥ 4 (the deep-dive headings) and the review-status phrase. Then eyeball `http://localhost:3000/blog` and `/blog/rndv` in a browser via `npm run dev` — check: hero image loads, figures are narrow/centered with working lightbox, headings don't overflow on mobile width (~390px), inline code inside code fences isn't double-bordered.

- [ ] **Step 5: Commit**

```bash
cd /Users/mattdelage/delage.io && git add src/public/blog/rndv/ src/src/content/blog/rndv.mdx && git commit -m "feat(blog): RNDV launch post — product story + technical deep-dive"
```

---

### Task 5: Final verification pass

**Files:** none new — verification + fixes only.

- [ ] **Step 1: Lint**

```bash
cd /Users/mattdelage/delage.io/src && npm run lint
```

Expected: PASS. Fix any errors in files this plan created (do not "fix" pre-existing lint issues in untouched files).

- [ ] **Step 2: Full build**

```bash
cd /Users/mattdelage/delage.io/src && npm run build
```

Expected: PASS, with `/blog` and `/blog/rndv` listed as statically generated routes.

- [ ] **Step 3: Cross-page regression check**

```bash
cd /Users/mattdelage/delage.io/src && (npm run start &) && sleep 4 && for p in / /coursework /blog /blog/rndv; do echo -n "$p -> "; curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000$p; done && kill %1
```

Expected: `200` for all four (coursework confirms the Lightbox extraction didn't regress it; `/` confirms the navLinks change renders).

- [ ] **Step 4: Commit any fixes**

```bash
cd /Users/mattdelage/delage.io && git status --short && git add -u src/ && git commit -m "fix(blog): lint/build fixes from final verification" || echo "nothing to fix"
```

(Only commit if fixes were actually needed; never `git add` the untracked resume/Docker files.)

---

## Self-review notes

- **Spec coverage:** MDX system (Task 1), index + slug routes + nav (Task 3), themed typography + Figure/lightbox + Callout (Tasks 2–3), post content matching the approved outline with all four deep dives, disclosure rules, and review-status close (Task 4), `notFound()` + build verification (Tasks 3–5). Spec's `src/content/blog` path adjusted to `src/src/content/blog` so the `@/content/...` tsconfig alias works — noted deviation, same intent.
- **Type consistency:** `PostMeta` fields and `Figure`/`Callout`/`PostCard`/`PostLayout` props match across Tasks 1–4; registry key `rndv` matches the MDX filename and frontmatter-driven static params.
- **Placeholders:** none — the post body ships verbatim in Task 4.
