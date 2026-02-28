import { motion, useScroll, useTransform } from "motion/react";
import cityImg from "figma:asset/df92866d4cff5ea120c3d2cabbe1303e9b964591.png";
import { GlitchText, ScanlineOverlay } from "./RetroEffects";
import { useRef } from "react";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  
  // Parallax effect - moves slower than scroll
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Pixelated cityscape background with parallax and hue-rotate animation */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src={cityImg}
          alt=""
          className="w-full h-full object-cover cityscape-hue-animation"
          style={{
            imageRendering: "pixelated",
            filter: "contrast(1.1) saturate(0.7) brightness(0.85)",
            transform: "scale(1.02)",
          }}
        />
        {/* Warm palette overlay to tie into theme */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #f1e3d3cc 0%, #f1e3d380 25%, #d88c9a30 50%, #8e7dbe30 75%, #f1e3d3dd 100%)",
          }}
        />
        {/* Scanline overlay for that retro CRT feel */}
        <ScanlineOverlay />
        {/* Extra pixel grid over the photo */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(#2a2438 1px, transparent 1px), linear-gradient(90deg, #2a2438 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        />
      </motion.div>

      {/* Decorative corner pixels */}
      <div
        className="absolute top-24 left-8 w-16 h-16 opacity-25 z-10"
        style={{
          backgroundImage:
            "linear-gradient(45deg, #d88c9a 25%, transparent 25%, transparent 75%, #d88c9a 75%), linear-gradient(45deg, #d88c9a 25%, transparent 25%, transparent 75%, #d88c9a 75%)",
          backgroundSize: "8px 8px",
          backgroundPosition: "0 0, 4px 4px",
        }}
      />
      <div
        className="absolute bottom-24 right-8 w-16 h-16 opacity-25 z-10"
        style={{
          backgroundImage:
            "linear-gradient(45deg, #99c1b9 25%, transparent 25%, transparent 75%, #99c1b9 75%), linear-gradient(45deg, #99c1b9 25%, transparent 25%, transparent 75%, #99c1b9 75%)",
          backgroundSize: "8px 8px",
          backgroundPosition: "0 0, 4px 4px",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-8 bg-[#8e7dbe]/60" />
          <span
            className="text-[#8e7dbe] tracking-[0.25em] uppercase"
            style={{
              fontFamily: "'Press Start 2P', cursive",
              fontSize: "0.5rem",
              textShadow: "0 1px 3px #f1e3d3aa",
            }}
          >
            Software Engineer &amp; Researcher
          </span>
          <div className="h-px w-8 bg-[#8e7dbe]/60" />
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <GlitchText
            as="h1"
            className="text-[#2a2438] mb-6"
            style={{
              fontFamily: "'Press Start 2P', cursive",
              fontSize: "clamp(1.2rem, 3.5vw, 2.2rem)",
              lineHeight: 1.8,
              textShadow: "2px 0px #d88c9a88, -2px 0px #99c1b988, 0px 2px #8e7dbe44, 0 0 20px #f1e3d3aa",
            }}
          >
            Building software
            <br />
            <span className="text-[#8e7dbe]">that makes a</span>
            <br />
            <span className="text-[#d88c9a]">difference</span>
          </GlitchText>
        </motion.div>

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
          <p
            className="text-[#2a2438]/70 max-w-xl mx-auto"
            style={{ fontFamily: "'VT323', monospace", fontSize: "1.3rem", lineHeight: 1.6 }}
          >
            Full-stack developer with experience across academia, research labs, and
            industry. Passionate about distributed systems, machine learning, and
            building tools people love.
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
            onClick={() =>
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-6 py-3 bg-[#8e7dbe] text-[#f1e3d3] border-2 border-[#8e7dbe] hover:bg-[#7a6aaa] transition-colors cursor-pointer"
            style={{
              fontFamily: "'Press Start 2P', cursive",
              fontSize: "0.55rem",
              boxShadow: "4px 4px 0px #2a243840",
            }}
          >
            VIEW PROJECTS
          </button>
          <button
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-6 py-3 bg-[#f1e3d3dd] text-[#2a2438] border-2 border-[#2a2438]/30 hover:border-[#d88c9a] hover:text-[#d88c9a] transition-all cursor-pointer"
            style={{
              fontFamily: "'Press Start 2P', cursive",
              fontSize: "0.55rem",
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
          {["TypeScript", "Python", "React", "Go", "Rust", "PostgreSQL", "AWS", "Docker"].map(
            (tech, i) => {
              const colors = ["#d88c9a", "#f2d0a9", "#99c1b9", "#8e7dbe"];
              const c = colors[i % colors.length];
              return (
                <span
                  key={tech}
                  className="px-3 py-1.5 border-2 text-[#2a2438]/70"
                  style={{
                    borderColor: c + "60",
                    background: c + "25",
                    backdropFilter: "blur(8px)",
                    fontFamily: "'VT323', monospace",
                    fontSize: "0.9rem",
                    boxShadow: "0 2px 8px rgba(42, 36, 56, 0.08)",
                  }}
                >
                  {tech}
                </span>
              );
            }
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span
          className="text-[#2a2438]/40"
          style={{ fontFamily: "'VT323', monospace", fontSize: "0.9rem", textShadow: "0 0 8px #f1e3d3" }}
        >
          scroll down
        </span>
        <div className="flex flex-col gap-0.5">
          <div className="w-2 h-2 bg-[#8e7dbe]/40" />
          <div className="w-2 h-2 bg-[#8e7dbe]/25" />
          <div className="w-2 h-2 bg-[#8e7dbe]/10" />
        </div>
      </motion.div>
    </section>
  );
}