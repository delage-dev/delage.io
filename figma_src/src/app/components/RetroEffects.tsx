import { useEffect, useRef, ReactNode, CSSProperties } from "react";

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
            numOctaves="3"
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
  className = "",
  as: Tag = "h2",
  style = {},
}: {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  style?: CSSProperties;
}) {
  const Component = Tag as any;
  return (
    <Component
      className={`relative ${className}`}
      style={{
        ...style,
        textShadow: "2px 0px #d88c9a88, -2px 0px #99c1b988, 0px 2px #8e7dbe44",
      }}
    >
      {children}
    </Component>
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
      className={`border-2 border-[#2a2438]/20 ${className}`}
      style={{ 
        boxShadow: `4px 4px 0px ${accentColor}40`,
        backdropFilter: "blur(8px)",
        background: "#f7efe6dd",
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 border-b-2 border-[#2a2438]/20"
        style={{ background: accentColor + "30" }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 border border-[#2a2438]/30 bg-[#d88c9a]" />
          <div className="w-2.5 h-2.5 border border-[#2a2438]/30 bg-[#f2d0a9]" />
          <div className="w-2.5 h-2.5 border border-[#2a2438]/30 bg-[#99c1b9]" />
        </div>
        <span
          className="text-[#2a2438]/60 ml-1 select-none"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
        >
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
  return (
    <div className="flex items-center gap-1 py-6 justify-center">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="w-2 h-2"
          style={{
            background: i % 3 === 0 ? color : i % 3 === 1 ? "#d88c9a" : "#99c1b9",
            opacity: 0.3 + Math.random() * 0.4,
          }}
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
    <div
      className="absolute inset-0 pointer-events-none z-10 opacity-10"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
      }}
    />
  );
}

/**
 * Subtle square grid background overlay — used on all non-hero sections.
 */
export function SquareGrid() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.045]"
      style={{
        backgroundImage:
          "linear-gradient(#2a2438 1px, transparent 1px), linear-gradient(90deg, #2a2438 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
  );
}