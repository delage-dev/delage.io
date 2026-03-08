"use client";

import { Calendar, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import {
    SquareGrid,
    SectionLabel,
    SectionHeading,
    SectionDescription,
} from "./RetroEffects";
import { experience, type Job } from "@/data/siteData";

function TimelineCard({ job, index }: { job: Job; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="relative pl-10 md:pl-14"
        >
            {/* Timeline dot (pixel square) */}
            <div
                className="absolute left-2 md:left-3 top-2 w-3 h-3 border-2"
                style={{ borderColor: job.color, background: job.color + "40" }}
            />

            <div
                className="p-5 md:p-7 border-2 border-[--border-light] bg-[--bg-card] hover:border-[--border-color] transition-colors"
                style={{
                    boxShadow: `4px 4px 0px ${job.color}25`,
                    backdropFilter: "blur(8px)",
                }}
            >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                        <h3 className="font-pixel text-[0.55rem] text-[--text-primary]" style={{ lineHeight: 2 }}>
                            {job.role}
                        </h3>
                        <p className="font-retro text-[1.2rem]" style={{ color: job.color }}>
                            {job.company}
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-[--text-faint] shrink-0">
                        <Calendar size={12} />
                        <span className="font-retro text-[1rem]">
                            {job.period} | {job.location}
                        </span>
                    </div>
                </div>

                <p className="font-retro text-[1.05rem] leading-relaxed text-[--text-muted] mb-4">
                    {job.description}
                </p>

                <ul className="space-y-2 mb-4">
                    {job.highlights.map((h) => (
                        <li
                            key={h}
                            className="flex items-start gap-2 font-retro text-[1rem] text-[--text-muted]"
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
                            className="px-2.5 py-1 border font-retro text-[0.9rem] text-[--text-muted] border-[--border-light]"
                            style={{ background: job.color + "10" }}
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

export function WorkSection() {
    return (
        <section
            id="work"
            className="relative py-24 px-6"
            style={{ background: "var(--bg-primary)" }}
        >
            <SquareGrid />
            <div className="relative max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <SectionLabel color="#d88c9a">{`// EXPERIENCE`}</SectionLabel>
                    <SectionHeading>Work Experience</SectionHeading>
                    <SectionDescription>
                        From startups to big tech — building impactful systems at every scale.
                    </SectionDescription>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Dashed pixel line */}
                    <div className="absolute left-[15px] md:left-[19px] top-0 bottom-0 w-0.5 timeline-line" />

                    <div className="space-y-8">
                        {experience.map((job, i) => (
                            <TimelineCard key={`${job.company}-${job.role}`} job={job} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
