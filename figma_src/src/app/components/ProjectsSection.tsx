import { motion } from "motion/react";
import { GlitchText, RetroWindow, SquareGrid } from "./RetroEffects";
import { Github, ExternalLink, Star, GitFork } from "lucide-react";

const projects = [
  {
    name: "DistroCache",
    description:
      "A distributed in-memory caching layer built in Rust with consistent hashing, automatic failover, and sub-millisecond read latency.",
    tech: ["Rust", "Tokio", "Redis Protocol"],
    stars: 1240,
    forks: 89,
    github: "#",
    demo: "#",
    color: "#d88c9a",
  },
  {
    name: "MLPipe",
    description:
      "End-to-end ML pipeline orchestration tool with DAG visualization, experiment tracking, and one-click deployment to Kubernetes.",
    tech: ["Python", "React", "FastAPI", "K8s"],
    stars: 870,
    forks: 134,
    github: "#",
    demo: "#",
    color: "#8e7dbe",
  },
  {
    name: "SyncBoard",
    description:
      "Real-time collaborative whiteboard with CRDT-based conflict resolution, supporting thousands of concurrent users with <50ms sync latency.",
    tech: ["TypeScript", "WebSocket", "Canvas", "Y.js"],
    stars: 2100,
    forks: 215,
    github: "#",
    demo: "#",
    color: "#99c1b9",
  },
  {
    name: "QueryLens",
    description:
      "SQL query analyzer and optimizer that provides visual execution plans, index suggestions, and performance profiling for PostgreSQL.",
    tech: ["Go", "PostgreSQL", "React", "D3.js"],
    stars: 560,
    forks: 42,
    github: "#",
    color: "#f2d0a9",
  },
  {
    name: "NetSim",
    description:
      "Network protocol simulator for educational purposes. Visualizes TCP, UDP, HTTP/2, and QUIC in an interactive browser environment.",
    tech: ["TypeScript", "WebAssembly", "Canvas"],
    stars: 430,
    forks: 67,
    github: "#",
    demo: "#",
    color: "#d88c9a",
  },
  {
    name: "ConfigForge",
    description:
      "Type-safe configuration management library with hot reloading, environment variable interpolation, and schema validation.",
    tech: ["Go", "YAML", "JSON Schema"],
    stars: 310,
    forks: 28,
    github: "#",
    color: "#8e7dbe",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 px-6" style={{ background: "#ede0d0" }}>
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span
            className="text-[#99c1b9] tracking-[0.2em] uppercase mb-3 block"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
          >
            {"// PROJECTS"}
          </span>
          <GlitchText
            as="h2"
            className="text-[#2a2438] mb-4"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "1.2rem", lineHeight: 1.8 }}
          >
            Open Source &amp; Side Projects
          </GlitchText>
          <p
            className="text-[#2a2438]/50 mb-12 max-w-xl"
            style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
          >
            Things I've built in my spare time — from systems tools to web apps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 * i }}
            >
              <div
                className="h-full border-2 border-[#2a2438]/10 bg-[#f7efe6dd] hover:border-[#2a2438]/20 transition-colors relative overflow-hidden"
                style={{ 
                  boxShadow: `4px 4px 0px ${project.color}30`,
                  backdropFilter: "blur(8px)",
                }}
              >
                {/* Color bar top */}
                <div className="h-1.5" style={{ background: project.color + "60" }} />

                {/* Header row */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-[#2a2438]/5">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2" style={{ background: project.color }} />
                    <div className="w-2 h-2 bg-[#2a2438]/10" />
                    <div className="w-2 h-2 bg-[#2a2438]/10" />
                  </div>
                  <div className="flex items-center gap-3">
                    <a href={project.github} className="text-[#2a2438]/30 hover:text-[#8e7dbe] transition-colors">
                      <Github size={14} />
                    </a>
                    {project.demo && (
                      <a href={project.demo} className="text-[#2a2438]/30 hover:text-[#8e7dbe] transition-colors">
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <h3
                    className="text-[#2a2438] mb-2"
                    style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.55rem", lineHeight: 1.8 }}
                  >
                    {project.name}
                  </h3>

                  <p
                    className="text-[#2a2438]/50 mb-4"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", lineHeight: 1.5 }}
                  >
                    {project.description}
                  </p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1 text-[#2a2438]/30">
                      <Star size={12} />
                      <span style={{ fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}>
                        {project.stars.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[#2a2438]/30">
                      <GitFork size={12} />
                      <span style={{ fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}>
                        {project.forks}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 border text-[#2a2438]/40 border-[#2a2438]/10"
                        style={{
                          background: project.color + "10",
                          fontFamily: "'VT323', monospace",
                          fontSize: "0.85rem",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}