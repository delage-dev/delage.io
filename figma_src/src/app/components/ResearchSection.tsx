import { GlitchText, RetroWindow, SquareGrid } from "./RetroEffects";
import { ExternalLink, Users } from "lucide-react";
import { motion } from "motion/react";

const papers = [
  {
    title: "Efficient Federated Learning with Gradient Compression in Heterogeneous Networks",
    venue: "NeurIPS 2023",
    authors: ["Alex Chen", "J. Smith", "R. Kumar"],
    abstract:
      "We propose a novel gradient compression technique that reduces communication overhead by 87% while maintaining model accuracy within 0.3% of the uncompressed baseline.",
    tags: ["Federated Learning", "Distributed Systems", "Optimization"],
    color: "#d88c9a",
  },
  {
    title: "Adaptive Consistency Protocols for Geo-Distributed Databases",
    venue: "SOSP 2022",
    authors: ["Alex Chen", "M. Johnson"],
    abstract:
      "A new consistency protocol that dynamically adjusts between strong and eventual consistency based on workload characteristics, achieving 2.4x throughput improvement.",
    tags: ["Distributed Databases", "Consistency", "Systems"],
    color: "#8e7dbe",
  },
  {
    title: "Real-Time Anomaly Detection in Streaming Data using Transformer Architectures",
    venue: "ICML 2022 Workshop",
    authors: ["Alex Chen", "P. Williams", "S. Lee"],
    abstract:
      "Applying transformer-based models to streaming anomaly detection, achieving state-of-the-art results on three benchmark datasets with sub-millisecond latency.",
    tags: ["Machine Learning", "Anomaly Detection", "Transformers"],
    color: "#99c1b9",
  },
];

export function ResearchSection() {
  return (
    <section id="research" className="relative py-24 px-6" style={{ background: "#ede0d0" }}>
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span
            className="text-[#8e7dbe] tracking-[0.2em] uppercase mb-3 block"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
          >
            {"// RESEARCH"}
          </span>
          <GlitchText
            as="h2"
            className="text-[#2a2438] mb-4"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "1.2rem", lineHeight: 1.8 }}
          >
            Publications &amp; Research
          </GlitchText>
          <p
            className="text-[#2a2438]/50 mb-12 max-w-xl"
            style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
          >
            My research focuses on distributed systems and applied machine learning.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-6 mb-10 p-4 border-2 border-[#2a2438]/10 bg-[#f7efe6dd]"
          style={{ 
            boxShadow: "3px 3px 0px #8e7dbe30",
            backdropFilter: "blur(8px)",
          }}
        >
          {[
            { val: "3", label: "PAPERS" },
            { val: "2", label: "TOP VENUES" },
            { val: "87%", label: "BEST IMPROVEMENT" },
          ].map((s) => (
            <div key={s.label} className="flex items-baseline gap-2">
              <span
                className="text-[#8e7dbe]"
                style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.9rem" }}
              >
                {s.val}
              </span>
              <span
                className="text-[#2a2438]/40"
                style={{ fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

        <div className="space-y-6">
          {papers.map((paper, i) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <RetroWindow title={paper.venue.toLowerCase().replace(/\s/g, "_")} accentColor={paper.color}>
                <div className="p-5 md:p-7">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span
                        className="inline-block px-2.5 py-1 mb-3 border-2 text-[#2a2438]/70"
                        style={{
                          borderColor: paper.color,
                          background: paper.color + "20",
                          fontFamily: "'Press Start 2P', cursive",
                          fontSize: "0.4rem",
                        }}
                      >
                        {paper.venue}
                      </span>
                      <h3
                        className="text-[#2a2438]"
                        style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.95rem", lineHeight: 1.5, fontWeight: 700 }}
                      >
                        {paper.title}
                      </h3>
                    </div>
                    <a href="#" className="text-[#2a2438]/30 hover:text-[#8e7dbe] transition-colors shrink-0">
                      <ExternalLink size={16} />
                    </a>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Users size={12} className="text-[#2a2438]/30" />
                    <p
                      className="text-[#2a2438]/40"
                      style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                    >
                      {paper.authors.join(", ")}
                    </p>
                  </div>

                  <p
                    className="text-[#2a2438]/50 mb-4"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1.05rem", lineHeight: 1.6 }}
                  >
                    {paper.abstract}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 border text-[#2a2438]/40 border-[#2a2438]/10 bg-[#f1e3d3]"
                        style={{ fontFamily: "'VT323', monospace", fontSize: "0.9rem" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </RetroWindow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}