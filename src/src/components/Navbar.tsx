"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { navLinks } from "@/data/siteData";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleClick = (href: string) => {
        setMobileOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav
            id="navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "border-b-2 border-[--border-color] shadow-sm"
                : "border-b-2 border-transparent"
                }`}
            style={{
                background: scrolled ? "#f1e3d3ee" : "transparent",
                backdropFilter: scrolled ? "blur(8px)" : "none",
            }}
        >
            <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
                {/* Logo */}
                <button
                    onClick={() => handleClick("#hero")}
                    className="flex items-center gap-3 cursor-pointer"
                    aria-label="Scroll to top"
                >
                    <div className="relative rounded-[2px] p-0.5" style={{ background: "#f1e3d3" }}>
                        <Image
                            src="/Delage_Pixelated_no_bg.png"
                            alt="DELAGE"
                            width={64}
                            height={43}
                            className="h-14 w-auto sm:h-16"
                            style={{ imageRendering: "pixelated", mixBlendMode: "multiply" }}
                            priority
                        />
                    </div>
                    <span className="font-pixel text-[0.7rem] text-[--text-primary] hidden sm:block">
                        DELAGE
                    </span>
                </button>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => handleClick(link.href)}
                            className="font-retro text-[1.1rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors cursor-pointer"
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                {/* Contact button */}
                <a
                    href="#contact"
                    onClick={(e) => {
                        e.preventDefault();
                        handleClick("#contact");
                    }}
                    className="hidden md:block px-4 py-1.5 border-2 border-[--soft-periwinkle] text-[--soft-periwinkle] hover:bg-[--soft-periwinkle] hover:text-[--almond-cream] transition-all cursor-pointer font-pixel text-[0.5rem]"
                >
                    CONTACT
                </a>

                {/* Mobile toggle */}
                <button
                    className="md:hidden text-[--text-primary] cursor-pointer"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div
                    className="md:hidden border-t-2 border-[--border-color] px-6 py-6 flex flex-col gap-4"
                    style={{ background: "#f1e3d3f0", backdropFilter: "blur(8px)" }}
                >
                    {navLinks.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => handleClick(link.href)}
                            className="font-retro text-[1.2rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors text-left cursor-pointer"
                        >
                            {">"} {link.label}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );
}
