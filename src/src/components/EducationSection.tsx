"use client";

import { Award, BookOpen } from "lucide-react";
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
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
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
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Award size={13} style={{ color: edu.color }} />
                            <span className="font-pixel text-[0.4rem] text-[--text-muted]">ACHIEVEMENTS</span>
                        </div>
                        <ul className="space-y-1.5">
                            {edu.achievements.map((a) => (
                                <li
                                    key={a}
                                    className="font-retro text-[1rem] text-[--text-muted] flex items-start gap-2"
                                >
                                    <span
                                        className="shrink-0 mt-1.5 w-2 h-2 inline-block"
                                        style={{ background: edu.color }}
                                    />
                                    {a}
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
            </div>
        </section>
    );
}
