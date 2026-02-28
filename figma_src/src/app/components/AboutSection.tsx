import { RetroWindow, GlitchText, PixelDivider, SquareGrid } from "./RetroEffects";
import { Code, Database, Cloud, Brain } from "lucide-react";

const skills = [
  { icon: Code, label: "Frontend", items: "React, Next.js, TypeScript, Vue", color: "#d88c9a" },
  { icon: Database, label: "Backend", items: "Node.js, Go, Python, Rust", color: "#8e7dbe" },
  { icon: Cloud, label: "Cloud", items: "AWS, GCP, Docker, Kubernetes", color: "#99c1b9" },
  { icon: Brain, label: "ML/AI", items: "PyTorch, TensorFlow, scikit-learn", color: "#f2d0a9" },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-6" style={{ background: "#ede0d0" }}>
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto">
        <span
          className="text-[#d88c9a] tracking-[0.2em] uppercase mb-3 block"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
        >
          {"// ABOUT_ME"}
        </span>
        <GlitchText
          as="h2"
          className="text-[#2a2438] mb-10"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "1.2rem", lineHeight: 1.8 }}
        >
          A bit about who I am
        </GlitchText>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Bio in retro window */}
          <RetroWindow title="bio.txt" accentColor="#8e7dbe">
            <div className="p-5">
              <p
                className="text-[#2a2438]/70 mb-4"
                style={{ fontFamily: "'VT323', monospace", fontSize: "1.15rem", lineHeight: 1.7 }}
              >
                {">"} I'm a software engineer based in San Francisco with 5+ years of experience
                building high-performance applications. My journey started in academia where I
                fell in love with algorithms and systems design.
              </p>
              <p
                className="text-[#2a2438]/70"
                style={{ fontFamily: "'VT323', monospace", fontSize: "1.15rem", lineHeight: 1.7 }}
              >
                {">"} When I'm not coding, you'll find me contributing to open source, reading
                research papers, or tinkering with side projects at the intersection of
                distributed systems and machine learning.
              </p>
              <div className="mt-4 flex items-center gap-1">
                <div className="w-2 h-3 bg-[#8e7dbe] animate-pulse" />
                <span
                  className="text-[#2a2438]/30"
                  style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                >
                  ready
                </span>
              </div>
            </div>
          </RetroWindow>

          {/* Skills grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((skill, i) => (
              <div
                key={skill.label}
                className="p-4 border-2 border-[#2a2438]/10 bg-[#f7efe6dd] hover:border-[#2a2438]/20 transition-colors relative overflow-hidden"
                style={{ 
                  boxShadow: `3px 3px 0px ${skill.color}30`,
                  backdropFilter: "blur(8px)",
                }}
              >
                {/* Tiny color accent */}
                <div
                  className="absolute top-0 right-0 w-8 h-8 opacity-20"
                  style={{ background: skill.color }}
                />
                <skill.icon size={20} style={{ color: skill.color }} className="mb-2" />
                <h4
                  className="text-[#2a2438] mb-1"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
                >
                  {skill.label}
                </h4>
                <p
                  className="text-[#2a2438]/50"
                  style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", lineHeight: 1.5 }}
                >
                  {skill.items}
                </p>
              </div>
            ))}
          </div>
        </div>

        <PixelDivider />
      </div>
    </section>
  );
}