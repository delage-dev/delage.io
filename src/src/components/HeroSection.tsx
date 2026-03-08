"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { GlitchText, ScanlineOverlay } from "./RetroEffects";
import { hero, accentColors } from "@/data/siteData";

export function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    const scrollTo = (id: string) =>
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

    return (
        <section
            ref={sectionRef}
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Parallax cityscape background */}
            <motion.div className="absolute inset-0" style={{ y }}>
                <Image
                    src="/cityscape.png"
                    alt=""
                    fill
                    className="object-cover cityscape-hue-animation"
                    style={{
                        imageRendering: "pixelated",
                        filter: "contrast(1.1) saturate(0.7) brightness(0.85)",
                        transform: "scale(1.02)",
                    }}
                    priority
                />
                {/* Warm palette overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(180deg, #f1e3d3cc 0%, #f1e3d380 25%, #d88c9a30 50%, #8e7dbe30 75%, #f1e3d3dd 100%)",
                    }}
                />
                <ScanlineOverlay />
                {/* Pixel grid over photo */}
                <div className="absolute inset-0 opacity-[0.08] pixel-grid" />
            </motion.div>

            {/* Decorative corner pixels */}
            <div
                className="absolute top-24 left-8 w-16 h-16 opacity-25 z-10 checkerboard"
                style={{ color: "#d88c9a" }}
            />
            <div
                className="absolute bottom-24 right-8 w-16 h-16 opacity-25 z-10 checkerboard"
                style={{ color: "#99c1b9" }}
            />

            <div className="relative z-10 text-center px-6 max-w-4xl">
                {/* Subtitle */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex items-center justify-center gap-3 mb-6"
                >
                    <div className="h-px w-8 bg-[--soft-periwinkle]/60" />
                    <span
                        className="text-[--soft-periwinkle] tracking-[0.25em] uppercase font-pixel text-[0.5rem]"
                        style={{ textShadow: "0 1px 3px #f1e3d3aa" }}
                    >
                        {hero.subtitle}
                    </span>
                    <div className="h-px w-8 bg-[--soft-periwinkle]/60" />
                </motion.div>

                {/* Main heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                >
                    <GlitchText
                        as="h1"
                        className="text-[--text-primary] mb-6"
                        style={{
                            fontFamily: "var(--font-pixel)",
                            fontSize: "clamp(1.2rem, 3.5vw, 2.2rem)",
                            lineHeight: 1.8,
                            textShadow:
                                "2px 0px #d88c9a88, -2px 0px #99c1b988, 0px 2px #8e7dbe44, 0 0 20px #f1e3d3aa",
                        }}
                    >
                        {hero.heading.line1}
                        <br />
                        <span className="text-[--soft-periwinkle]">{hero.heading.line2}</span>
                        <br />
                        <span className="text-[--old-rose]">{hero.heading.line3}</span>
                    </GlitchText>
                </motion.div>

                {/* Description */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="inline-block px-5 py-4 mb-10"
                    style={{
                        background: "#f1e3d3dd",
                        backdropFilter: "blur(8px)",
                        border: "2px solid #2a243820",
                        boxShadow: "0 4px 20px rgba(42, 36, 56, 0.1)",
                    }}
                >
                    <p className="font-retro text-[1.3rem] leading-relaxed text-[--text-primary]/70 max-w-xl mx-auto">
                        {hero.description}
                    </p>
                </motion.div>

                {/* CTA buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <button
                        onClick={() => scrollTo("#projects")}
                        className="px-6 py-3 bg-[--soft-periwinkle] text-[--almond-cream] border-2 border-[--soft-periwinkle] hover:bg-[#7a6aaa] transition-colors cursor-pointer font-pixel text-[0.55rem]"
                        style={{ boxShadow: "4px 4px 0px #2a243840" }}
                    >
                        VIEW PROJECTS
                    </button>
                    <button
                        onClick={() => scrollTo("#contact")}
                        className="px-6 py-3 text-[--text-primary] border-2 border-[--text-primary]/30 hover:border-[--old-rose] hover:text-[--old-rose] transition-all cursor-pointer font-pixel text-[0.55rem]"
                        style={{
                            background: "#f1e3d3dd",
                            boxShadow: "4px 4px 0px #2a243830",
                            backdropFilter: "blur(8px)",
                        }}
                    >
                        GET IN TOUCH
                    </button>
                </motion.div>

                {/* Tech stack pills */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-16 flex flex-wrap items-center justify-center gap-2"
                >
                    {hero.techStack.map((tech, i) => {
                        const c = accentColors[i % accentColors.length];
                        return (
                            <span
                                key={tech}
                                className="px-3 py-1.5 border-2 font-retro text-[0.9rem] text-[--text-primary]/70"
                                style={{
                                    borderColor: c + "60",
                                    background: c + "25",
                                    backdropFilter: "blur(8px)",
                                    boxShadow: "0 2px 8px rgba(42, 36, 56, 0.08)",
                                }}
                            >
                                {tech}
                            </span>
                        );
                    })}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <span
                    className="font-retro text-[0.9rem] text-[--text-primary]/40"
                    style={{ textShadow: "0 0 8px #f1e3d3" }}
                >
                    scroll down
                </span>
                <div className="flex flex-col gap-0.5">
                    <div className="w-2 h-2 bg-[--soft-periwinkle]/40" />
                    <div className="w-2 h-2 bg-[--soft-periwinkle]/25" />
                    <div className="w-2 h-2 bg-[--soft-periwinkle]/10" />
                </div>
            </motion.div>
        </section>
    );
}
