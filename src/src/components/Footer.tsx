import Image from "next/image";
import { SquareGrid } from "./RetroEffects";

export function Footer() {
    return (
        <footer
            className="relative py-8 px-6 border-t-2 border-[--border-light]"
            style={{ background: "var(--bg-footer)" }}
        >
            <SquareGrid />
            <div className="relative max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Image
                        // src="/Delage_Pixelated_no_bg.png"
                        src="/Delage_Pixelated_no_bg.svg"
                        alt="DELAGE"
                        width={32}
                        height={22}
                        className="h-8 w-auto"
                        style={{ imageRendering: "pixelated", mixBlendMode: "multiply", display: "none" }}
                    />
                    <p className="font-retro text-[1rem] text-[--text-faint]">
                        &copy; {new Date().getFullYear()} Matt Delage. Built with Next.js &amp; Tailwind CSS.
                    </p>
                </div>
                <p className="font-pixel text-[0.35rem] text-[--text-ghost]">
                    DESIGNED WITH LOVE
                </p>
            </div>
        </footer>
    );
}
