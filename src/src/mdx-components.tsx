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
