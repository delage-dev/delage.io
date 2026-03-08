"use client";

import { Code, Database, Cloud, Brain } from "lucide-react";
import {
    RetroWindow,
    SquareGrid,
    PixelDivider,
    SectionLabel,
    SectionHeading,
} from "./RetroEffects";
import { about, skills, type Skill } from "@/data/siteData";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }>> = {
    Code,
    Database,
    Cloud,
    Brain,
};

function SkillCard({ skill }: { skill: Skill }) {
    const Icon = iconMap[skill.icon];
    return (
        <div
            className="p-4 border-2 border-[--border-light] bg-[--bg-card] hover:border-[--border-color] transition-colors relative overflow-hidden"
            style={{
                boxShadow: `3px 3px 0px ${skill.color}30`,
                backdropFilter: "blur(8px)",
            }}
        >
            <div
                className="absolute top-0 right-0 w-8 h-8 opacity-20"
                style={{ background: skill.color }}
            />
            {Icon && <Icon size={20} style={{ color: skill.color }} className="mb-2" />}
            <h4 className="font-pixel text-[0.5rem] text-[--text-primary] mb-1">{skill.label}</h4>
            <p className="font-retro text-[1rem] leading-relaxed text-[--text-muted]">{skill.items}</p>
        </div>
    );
}

export function AboutSection() {
    return (
        <section id="about" className="relative py-24 px-6" style={{ background: "var(--bg-secondary)" }}>
            <SquareGrid />
            <div className="relative max-w-6xl mx-auto">
                <SectionLabel color="#d88c9a">{`// ABOUT_ME`}</SectionLabel>
                <SectionHeading>A bit about who I am</SectionHeading>

                <div className="grid md:grid-cols-2 gap-10 items-start">
                    {/* Bio in retro window */}
                    <RetroWindow title="bio.txt" accentColor="#8e7dbe">
                        <div className="p-5">
                            {about.bio.map((paragraph, i) => (
                                <p
                                    key={i}
                                    className={`font-retro text-[1.15rem] leading-[1.7] text-[--text-primary]/70 ${i < about.bio.length - 1 ? "mb-4" : ""
                                        }`}
                                >
                                    {paragraph}
                                </p>
                            ))}
                            <div className="mt-4 flex items-center gap-1">
                                <div className="w-2 h-3 bg-[--soft-periwinkle] cursor-blink" />
                                <span className="font-retro text-[1rem] text-[--text-ghost]">ready</span>
                            </div>
                        </div>
                    </RetroWindow>

                    {/* Skills grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {skills.map((skill) => (
                            <SkillCard key={skill.label} skill={skill} />
                        ))}
                    </div>
                </div>

                <PixelDivider />
            </div>
        </section>
    );
}
