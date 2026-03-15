"use client";

import { Award, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import {
    RetroWindow,
    SquareGrid,
    SectionLabel,
    SectionHeading,
    SectionDescription,
    Tag,
} from "./RetroEffects";
import { education, type Education } from "@/data/siteData";

function EducationCard({ edu }: { edu: Education }) {
    return (
        <RetroWindow
            title={edu.school.toLowerCase().replace(/\s/g, "_") + ".edu"}
            accentColor={edu.color}
        >
            <div className="p-5 md:p-7">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                    <div>
                        <h3
                            className="font-pixel text-[0.6rem] text-[--text-primary]"
                            style={{ lineHeight: 2 }}
                        >
                            {edu.degree}
                        </h3>
                        <p className="font-retro text-[1.2rem] mt-1" style={{ color: edu.color }}>
                            {edu.school}
                        </p>
                        <p className="font-retro text-[1rem] text-[--text-faint]">{edu.focus}</p>
                    </div>
                    <div className="text-right">
                        <span className="font-retro text-[1.1rem] text-[--text-muted]">{edu.period}</span>
                        <p className="font-pixel text-[0.45rem] text-[--text-faint]">GPA: {edu.gpa}</p>
                    </div>
                </div>

                {/* Courses & Achievements */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-3">
                            <BookOpen size={13} style={{ color: edu.color }} />
                            <span className="font-pixel text-[0.4rem] text-[--text-muted]">KEY COURSES</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {edu.courses.map((c) => (
                                <Tag key={c} color={edu.color}>
                                    {c}
                                </Tag>
                            ))}
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="flex items-center justify-end gap-2 mb-3">
                            <span className="font-pixel text-[0.4rem] text-[--text-muted]">ACHIEVEMENTS</span>
                            <Award size={13} style={{ color: edu.color }} />
                        </div>
                        <ul className="space-y-1.5">
                            {edu.achievements.map((a) => (
                                <li
                                    key={a}
                                    className="font-retro text-[1rem] text-[--text-muted] flex items-start justify-end gap-2 text-right"
                                >
                                    {a}
                                    <span
                                        className="shrink-0 mt-1.5 w-2 h-2 inline-block"
                                        style={{ background: edu.color }}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </RetroWindow>
    );
}

export function EducationSection() {
    return (
        <section
            id="education"
            className="relative py-24 px-6"
            style={{ background: "var(--bg-primary)" }}
        >
            <SquareGrid />
            <div className="relative max-w-6xl mx-auto">
                <SectionLabel color="#99c1b9">{`// EDUCATION`}</SectionLabel>
                <SectionHeading>Academic Background</SectionHeading>
                <SectionDescription>
                    A strong foundation in theory and practice from top-tier institutions.
                </SectionDescription>

                <div className="space-y-8">
                    {education.map((edu) => (
                        <EducationCard key={edu.degree} edu={edu} />
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link
                        href="/coursework"
                        className="inline-flex items-center gap-2 px-5 py-2 border-2 border-[--soft-periwinkle] text-[--soft-periwinkle] hover:bg-[--soft-periwinkle] hover:text-[--almond-cream] transition-all font-pixel text-[0.5rem]"
                    >
                        VIEW COURSEWORK <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
