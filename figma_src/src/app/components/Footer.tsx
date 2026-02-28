import logoImg from "figma:asset/6665606431ff172505f679ca24ba501e3fbc5e67.png";
import { SquareGrid } from "./RetroEffects";

export function Footer() {
  return (
    <footer
      className="relative py-8 px-6 border-t-2 border-[#2a2438]/10"
      style={{ background: "#e8d5c0" }}
    >
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="DELAGE"
            className="h-8 w-auto"
            style={{ imageRendering: "pixelated", mixBlendMode: "multiply" }}
          />
          <p
            className="text-[#2a2438]/40"
            style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
          >
            &copy; 2026 Alex Chen. Built with React &amp; Tailwind CSS.
          </p>
        </div>
        <p
          className="text-[#2a2438]/25"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.35rem" }}
        >
          DESIGNED WITH LOVE
        </p>
      </div>
    </footer>
  );
}