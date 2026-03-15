"use client";

import { useState } from "react";
import {
    Mail,
    MapPin,
    Phone,
    Github,
    Linkedin,
    Twitter,
    Send,
} from "lucide-react";
import { motion } from "motion/react";
import {
    RetroWindow,
    PixelDivider,
    SquareGrid,
    SectionLabel,
    SectionHeading,
    SectionDescription,
} from "./RetroEffects";
import { contactInfo, socialLinks, contactStats } from "@/data/siteData";

const contactIconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
    Mail,
    MapPin,
    Phone,
};

const socialIconMap: Record<string, React.ComponentType<{ size?: number }>> = {
    Github,
    Linkedin,
    Twitter,
};

export function ContactSection() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error();

            setStatus("sent");
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setStatus("idle"), 3000);
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 4000);
        }
    };

    return (
        <section
            id="contact"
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
                    <SectionLabel color="#d88c9a">{`// CONTACT`}</SectionLabel>
                    <SectionHeading>Let&apos;s Connect</SectionHeading>
                    <SectionDescription>
                        Interested in collaborating, have a question, or just want to say hi?
                    </SectionDescription>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10">
                    {/* Contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="space-y-5">
                            {contactInfo.map((item) => {
                                const Icon = contactIconMap[item.icon];
                                return (
                                    <div key={item.label} className="flex items-center gap-4">
                                        <div
                                            className="w-10 h-10 border-2 flex items-center justify-center"
                                            style={{ borderColor: item.color + "50", background: item.color + "15" }}
                                        >
                                            {Icon && <Icon size={16} style={{ color: item.color }} />}
                                        </div>
                                        <div>
                                            <p className="font-pixel text-[0.35rem] text-[--text-faint]">
                                                {item.label.toUpperCase()}
                                            </p>
                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    className="font-retro text-[1.1rem] text-[--text-primary]/70 hover:text-[--soft-periwinkle] transition-colors"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className="font-retro text-[1.1rem] text-[--text-primary]/70">
                                                    {item.value}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Social links */}
                        <div className="mt-8">
                            <p className="font-pixel text-[0.4rem] text-[--text-faint] mb-4">
                                FIND ME ONLINE
                            </p>
                            <div className="flex items-center gap-3">
                                {socialLinks.map((social, idx) => {
                                    const Icon = socialIconMap[social.icon];
                                    return (
                                        <a
                                            key={idx}
                                            href={social.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-10 h-10 border-2 flex items-center justify-center transition-all hover:scale-105"
                                            style={{
                                                borderColor: social.color + "40",
                                                color: social.color,
                                                boxShadow: `2px 2px 0px ${social.color}20`,
                                            }}
                                            aria-label={social.icon}
                                        >
                                            {Icon && <Icon size={16} />}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="mt-10 grid grid-cols-3 gap-3">
                            {contactStats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="text-center p-4 border-2 border-[--border-light] bg-[--bg-card]"
                                    style={{
                                        boxShadow: `3px 3px 0px ${stat.color}20`,
                                        backdropFilter: "blur(8px)",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <p className="font-pixel text-[0.9rem] text-[--text-primary]">{stat.value}</p>
                                    <p className="font-pixel text-[0.3rem] text-[--text-ghost] mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        <RetroWindow title="new_message.txt" accentColor="#d88c9a">
                            <form onSubmit={handleSubmit} className="p-5 md:p-7 space-y-5">
                                <div>
                                    <label className="block font-pixel text-[0.4rem] text-[--text-muted] mb-2">
                                        NAME
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-[--bg-primary] border-2 border-[--border-color] text-[--text-primary] placeholder-[--text-ghost] focus:outline-none focus:border-[--soft-periwinkle]/50 transition-colors font-retro text-[1.1rem]"
                                        placeholder="> enter your name..."
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block font-pixel text-[0.4rem] text-[--text-muted] mb-2">
                                        EMAIL
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-[--bg-primary] border-2 border-[--border-color] text-[--text-primary] placeholder-[--text-ghost] focus:outline-none focus:border-[--soft-periwinkle]/50 transition-colors font-retro text-[1.1rem]"
                                        placeholder="> you@email.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block font-pixel text-[0.4rem] text-[--text-muted] mb-2">
                                        MESSAGE
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-3 bg-[--bg-primary] border-2 border-[--border-color] text-[--text-primary] placeholder-[--text-ghost] focus:outline-none focus:border-[--soft-periwinkle]/50 transition-colors resize-none font-retro text-[1.1rem]"
                                        placeholder="> tell me about your project..."
                                        required
                                    />
                                </div>
                                <button
                                    id="contact-submit"
                                    type="submit"
                                    disabled={status === "sending"}
                                    className="w-full px-6 py-3 bg-[--soft-periwinkle] text-[--almond-cream] border-2 border-[--soft-periwinkle] flex items-center justify-center gap-2 transition-colors hover:bg-[#7a6aaa] cursor-pointer font-pixel text-[0.5rem] disabled:opacity-60 disabled:cursor-not-allowed"
                                    style={{ boxShadow: "4px 4px 0px #2a243820" }}
                                >
                                    {status === "sending" ? (
                                        "SENDING..."
                                    ) : status === "sent" ? (
                                        "MESSAGE SENT!"
                                    ) : status === "error" ? (
                                        "FAILED — TRY AGAIN"
                                    ) : (
                                        <>
                                            <Send size={14} />
                                            SEND MESSAGE
                                        </>
                                    )}
                                </button>
                            </form>
                        </RetroWindow>
                    </motion.div>
                </div>

                <PixelDivider />
            </div>
        </section>
    );
}
