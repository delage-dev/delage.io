"use client";

import { ExternalLink, Users } from "lucide-react";
import { motion } from "motion/react";
import {
    RetroWindow,
    SquareGrid,
    SectionLabel,
    SectionHeading,
    SectionDescription,
    Tag,
} from "./RetroEffects";
import { papers, researchStats, type Paper } from "@/data/siteData";

function PaperCard({ paper, index }: { paper: Paper; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
        >
            <RetroWindow
                title={paper.venue.toLowerCase().replace(/\s/g, "_")}
                accentColor={paper.color}
            >
                <div className="p-5 md:p-7">
                    <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                            <span
                                className="inline-block px-2.5 py-1 mb-3 border-2 font-pixel text-[0.4rem] text-[--text-primary]/70"
                                style={{
                                    borderColor: paper.color,
                                    background: paper.color + "20",
                                }}
                            >
                                {paper.venue}
                            </span>
                            <h3
                                className="text-[--text-primary] font-mono font-bold"
                                style={{ fontSize: "0.95rem", lineHeight: 1.5 }}
                            >
                                {paper.title}
                            </h3>
                        </div>
                        <a
                            href="#"
                            className="text-[--text-ghost] hover:text-[--soft-periwinkle] transition-colors shrink-0"
                            aria-label="View paper"
                        >
                            <ExternalLink size={16} />
                        </a>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                        <Users size={12} className="text-[--text-ghost]" />
                        <p className="font-retro text-[1rem] text-[--text-faint]">
                            {paper.authors.join(", ")}
                        </p>
                    </div>

                    <p className="font-retro text-[1.05rem] leading-relaxed text-[--text-muted] mb-4">
                        {paper.abstract}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {paper.tags.map((tag) => (
                            <Tag key={tag} variant="subtle">
                                {tag}
                            </Tag>
                        ))}
                    </div>
                </div>
            </RetroWindow>
        </motion.div>
    );
}

export function ResearchSection() {
    return (
        <section
            id="research"
            className="relative py-24 px-6"
            style={{ background: "var(--bg-secondary)" }}
        >
            <SquareGrid />
            <div className="relative max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <SectionLabel color="#8e7dbe">{`// RESEARCH`}</SectionLabel>
                    <SectionHeading>Publications &amp; Research</SectionHeading>
                    <SectionDescription>
                        Stay tuned for upcoming research and publications.
                    </SectionDescription>
                </motion.div>

                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-6 mb-10 p-4 border-2 border-[--border-light] bg-[--bg-card]"
                    style={{
                        boxShadow: "3px 3px 0px #8e7dbe30",
                        backdropFilter: "blur(8px)",
                        display: "none",
                    }}
                >
                    {researchStats.map((s) => (
                        <div key={s.label} className="flex items-baseline gap-2">
                            <span className="font-pixel text-[0.9rem] text-[--soft-periwinkle]">{s.val}</span>
                            <span className="font-retro text-[0.95rem] text-[--text-faint]">{s.label}</span>
                        </div>
                    ))}
                </motion.div>

                <div className="space-y-6">
                    {papers.map((paper, i) => (
                        <PaperCard key={paper.title} paper={paper} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
