"use client";

import { ReactNode, CSSProperties } from "react";

/**
 * SVG noise filter — rendered once, referenced by CSS url(#noise).
 */
export function NoiseSVG() {
    return (
        <svg className="fixed w-0 h-0" aria-hidden="true">
            <defs>
                <filter id="noise">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.65"
                        numOctaves={3}
                        stitchTiles="stitch"
                    />
                    <feColorMatrix type="saturate" values="0" />
                </filter>
            </defs>
        </svg>
    );
}

/**
 * Full-screen noise overlay — add once at app root.
 */
export function NoiseOverlay() {
    return (
        <div
            className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.04] mix-blend-multiply"
            style={{ filter: "url(#noise)", width: "100%", height: "100%" }}
        />
    );
}

/**
 * Chromatic aberration heading — splits text into RGB channels.
 */
export function GlitchText({
    children,
    as: Tag = "h2",
    className = "",
    style = {},
}: {
    children: ReactNode;
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "p";
    className?: string;
    style?: CSSProperties;
}) {
    return (
        <Tag className={`relative glitch-text ${className}`} style={style}>
            {children}
        </Tag>
    );
}

/**
 * Retro window frame — mimics old-school OS windows.
 */
export function RetroWindow({
    title = "untitled",
    children,
    className = "",
    accentColor = "#8e7dbe",
}: {
    title?: string;
    children: ReactNode;
    className?: string;
    accentColor?: string;
}) {
    return (
        <div
            className={`border-2 border-[--border-color] ${className}`}
            style={{
                boxShadow: `4px 4px 0px ${accentColor}40`,
                backdropFilter: "blur(8px)",
                background: "var(--bg-card)",
            }}
        >
            {/* Title bar */}
            <div
                className="flex items-center gap-2 px-3 py-1.5 border-b-2 border-[--border-color]"
                style={{ background: accentColor + "30" }}
            >
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 border border-[--text-ghost] bg-[--old-rose]" />
                    <div className="w-2.5 h-2.5 border border-[--text-ghost] bg-[--soft-apricot]" />
                    <div className="w-2.5 h-2.5 border border-[--text-ghost] bg-[--muted-teal]" />
                </div>
                <span className="font-pixel text-[0.5rem] text-[--text-muted] ml-1 select-none">
                    {title}
                </span>
            </div>
            {/* Content */}
            <div className="bg-transparent">{children}</div>
        </div>
    );
}

/**
 * Pixelated divider.
 */
export function PixelDivider({ color = "#8e7dbe" }: { color?: string }) {
    const dots = Array.from({ length: 20 }, (_, i) => {
        const bg = i % 3 === 0 ? color : i % 3 === 1 ? "#d88c9a" : "#99c1b9";
        const opacity = 0.3 + (((i * 7 + 3) % 10) / 10) * 0.4; // deterministic pseudo-random
        return { bg, opacity };
    });

    return (
        <div className="flex items-center gap-1 py-6 justify-center">
            {dots.map((dot, i) => (
                <div
                    key={i}
                    className="w-2 h-2"
                    style={{ background: dot.bg, opacity: dot.opacity }}
                />
            ))}
        </div>
    );
}

/**
 * Scanline overlay for images.
 */
export function ScanlineOverlay() {
    return (
        <div className="absolute inset-0 pointer-events-none z-10 opacity-10 scanline-overlay" />
    );
}

/**
 * Subtle square grid background overlay — used on all non-hero sections.
 */
export function SquareGrid() {
    return (
        <div className="absolute inset-0 pointer-events-none opacity-[0.045] square-grid" />
    );
}

/**
 * Section subtitle label — e.g. "// ABOUT_ME"
 */
export function SectionLabel({
    children,
    color = "#d88c9a",
}: {
    children: ReactNode;
    color?: string;
}) {
    return (
        <span
            className="font-pixel text-[0.5rem] tracking-[0.2em] uppercase mb-3 block"
            style={{ color }}
        >
            {children}
        </span>
    );
}

/**
 * Section heading with glitch effect.
 */
export function SectionHeading({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <GlitchText
            as="h2"
            className={`text-[--text-primary] mb-4 ${className}`}
            style={{ fontFamily: "var(--font-pixel)", fontSize: "1.2rem", lineHeight: 1.8 }}
        >
            {children}
        </GlitchText>
    );
}

/**
 * Section description paragraph.
 */
export function SectionDescription({ children }: { children: ReactNode }) {
    return (
        <p className="font-retro text-[1.2rem] text-[--text-muted] mb-12 max-w-xl">
            {children}
        </p>
    );
}

/**
 * Tag / pill used for tech stacks and topic labels.
 */
export function Tag({
    children,
    color,
    variant = "outlined",
}: {
    children: ReactNode;
    color?: string;
    variant?: "outlined" | "subtle";
}) {
    if (variant === "subtle") {
        return (
            <span
                className="px-2.5 py-1 border font-retro text-[0.9rem] text-[--text-faint] border-[--border-light]"
                style={{ background: color ? color + "10" : "var(--bg-primary)" }}
            >
                {children}
            </span>
        );
    }

    return (
        <span
            className="px-2.5 py-1 border-2 font-retro text-[0.95rem] text-[--text-muted]"
            style={{
                borderColor: (color ?? "#8e7dbe") + "40",
                background: (color ?? "#8e7dbe") + "10",
            }}
        >
            {children}
        </span>
    );
}
