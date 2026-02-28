import { motion } from "motion/react";
import { GlitchText, SquareGrid } from "./RetroEffects";
import { Calendar, ChevronRight } from "lucide-react";

const experience = [
  {
    company: "Meta",
    role: "Senior Software Engineer",
    period: "2023 - Present",
    location: "Menlo Park, CA",
    description:
      "Building next-gen infrastructure for distributed ML training pipelines serving billions of requests daily.",
    highlights: [
      "Designed and shipped a new task scheduling system reducing training job latency by 35%",
      "Led migration of legacy services to a microservices architecture (Go + gRPC)",
      "Mentored 3 junior engineers and led technical design reviews",
    ],
    tech: ["Go", "Python", "gRPC", "Kubernetes", "PyTorch"],
    color: "#8e7dbe",
  },
  {
    company: "Stripe",
    role: "Software Engineer",
    period: "2022 - 2023",
    location: "San Francisco, CA",
    description:
      "Worked on the Payments Infrastructure team, ensuring reliability and performance of payment processing systems.",
    highlights: [
      "Improved payment success rates by 1.2% through retry mechanism optimizations",
      "Built real-time monitoring dashboard for payment flow anomalies",
      "Contributed to company-wide migration to Ruby 3.2",
    ],
    tech: ["Ruby", "TypeScript", "React", "AWS", "Kafka"],
    color: "#d88c9a",
  },
  {
    company: "Google",
    role: "Software Engineering Intern",
    period: "Summer 2021",
    location: "Mountain View, CA",
    description:
      "Developed tooling for the Cloud Spanner team to improve developer experience and database performance testing.",
    highlights: [
      "Created automated performance regression testing framework",
      "Reduced integration test suite runtime by 40%",
      "Work contributed to internal paper on database testing best practices",
    ],
    tech: ["Java", "C++", "Spanner", "Protocol Buffers"],
    color: "#99c1b9",
  },
  {
    company: "Startup (YC W20)",
    role: "Founding Engineer",
    period: "2020 - 2021",
    location: "Remote",
    description:
      "First engineering hire at an early-stage developer tools startup. Built the core product from zero to launch.",
    highlights: [
      "Architected full-stack SaaS platform from scratch (React + Node.js + PostgreSQL)",
      "Implemented CI/CD pipelines, observability stack, and infrastructure-as-code",
      "Grew to 500+ beta users within 3 months of launch",
    ],
    tech: ["TypeScript", "React", "Node.js", "PostgreSQL", "Terraform"],
    color: "#f2d0a9",
  },
];

export function WorkSection() {
  return (
    <section id="work" className="relative py-24 px-6" style={{ background: "#f1e3d3" }}>
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span
            className="text-[#d88c9a] tracking-[0.2em] uppercase mb-3 block"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
          >
            {"// EXPERIENCE"}
          </span>
          <GlitchText
            as="h2"
            className="text-[#2a2438] mb-4"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "1.2rem", lineHeight: 1.8 }}
          >
            Work Experience
          </GlitchText>
          <p
            className="text-[#2a2438]/50 mb-12 max-w-xl"
            style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
          >
            From startups to big tech — building impactful systems at every scale.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Pixel line */}
          <div
            className="absolute left-[15px] md:left-[19px] top-0 bottom-0 w-0.5"
            style={{
              backgroundImage: "repeating-linear-gradient(to bottom, #8e7dbe40 0px, #8e7dbe40 4px, transparent 4px, transparent 8px)",
            }}
          />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.div
                key={`${job.company}-${job.role}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="relative pl-10 md:pl-14"
              >
                {/* Timeline dot (pixel square) */}
                <div
                  className="absolute left-2 md:left-3 top-2 w-3 h-3 border-2"
                  style={{
                    borderColor: job.color,
                    background: job.color + "40",
                  }}
                />

                <div
                  className="p-5 md:p-7 border-2 border-[#2a2438]/10 bg-[#f7efe6dd] hover:border-[#2a2438]/20 transition-colors"
                  style={{ 
                    boxShadow: `4px 4px 0px ${job.color}25`,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                      <h3
                        className="text-[#2a2438]"
                        style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.55rem", lineHeight: 2 }}
                      >
                        {job.role}
                      </h3>
                      <p
                        style={{ color: job.color, fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
                      >
                        {job.company}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-[#2a2438]/40 shrink-0">
                      <Calendar size={12} />
                      <span style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}>
                        {job.period} | {job.location}
                      </span>
                    </div>
                  </div>

                  <p
                    className="text-[#2a2438]/50 mb-4"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1.05rem", lineHeight: 1.6 }}
                  >
                    {job.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {job.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-[#2a2438]/50"
                        style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                      >
                        <ChevronRight size={12} style={{ color: job.color }} className="mt-1 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 border text-[#2a2438]/50 border-[#2a2438]/10"
                        style={{
                          background: job.color + "10",
                          fontFamily: "'VT323', monospace",
                          fontSize: "0.9rem",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}