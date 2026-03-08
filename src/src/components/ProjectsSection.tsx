"use client";

import { Github, ExternalLink, Star, GitFork } from "lucide-react";
import { motion } from "motion/react";
import {
    SquareGrid,
    SectionLabel,
    SectionHeading,
    SectionDescription,
} from "./RetroEffects";
import { projects, type Project } from "@/data/siteData";

function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 * index }}
        >
            <div
                className="h-full border-2 border-[--border-light] bg-[--bg-card] hover:border-[--border-color] transition-colors relative overflow-hidden"
                style={{
                    boxShadow: `4px 4px 0px ${project.color}30`,
                    backdropFilter: "blur(8px)",
                }}
            >
                {/* Color bar top */}
                <div className="h-1.5" style={{ background: project.color + "60" }} />

                {/* Header row */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-[--border-light]">
                    <div className="flex gap-1.5">
                        <div className="w-2 h-2" style={{ background: project.color }} />
                        <div className="w-2 h-2 bg-[--text-primary]/10" />
                        <div className="w-2 h-2 bg-[--text-primary]/10" />
                    </div>
                    <div className="flex items-center gap-3">
                        <a
                            href={project.github}
                            className="text-[--text-ghost] hover:text-[--soft-periwinkle] transition-colors"
                            aria-label={`${project.name} on GitHub`}
                        >
                            <Github size={14} />
                        </a>
                        {project.demo && (
                            <a
                                href={project.demo}
                                className="text-[--text-ghost] hover:text-[--soft-periwinkle] transition-colors"
                                aria-label={`${project.name} demo`}
                            >
                                <ExternalLink size={14} />
                            </a>
                        )}
                    </div>
                </div>

                <div className="p-5">
                    <h3
                        className="font-pixel text-[0.55rem] text-[--text-primary] mb-2"
                        style={{ lineHeight: 1.8 }}
                    >
                        {project.name}
                    </h3>

                    <p className="font-retro text-[1rem] leading-relaxed text-[--text-muted] mb-4">
                        {project.description}
                    </p>

                    <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-1 text-[--text-ghost]">
                            <Star size={12} />
                            <span className="font-retro text-[0.95rem]">
                                {project.stars.toLocaleString()}
                            </span>
                        </div>
                        <div className="flex items-center gap-1 text-[--text-ghost]">
                            <GitFork size={12} />
                            <span className="font-retro text-[0.95rem]">{project.forks}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                            <span
                                key={t}
                                className="px-2 py-0.5 border font-retro text-[0.85rem] text-[--text-faint] border-[--border-light]"
                                style={{ background: project.color + "10" }}
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export function ProjectsSection() {
    return (
        <section
            id="projects"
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
                    <SectionLabel color="#99c1b9">{`// PROJECTS`}</SectionLabel>
                    <SectionHeading>Open Source &amp; Side Projects</SectionHeading>
                    <SectionDescription>
                        Things I&apos;ve built in my spare time — from systems tools to web apps.
                    </SectionDescription>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.name} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
