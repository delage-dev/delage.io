"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/data/siteData";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [contactVisible, setContactVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);

        const heroSection = document.getElementById("hero");
        let observer: IntersectionObserver;

        if (heroSection) {
            observer = new IntersectionObserver(
                ([entry]) => {
                    setContactVisible(!entry.isIntersecting);
                },
                { threshold: 0.1 }
            );
            observer.observe(heroSection);
        }

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (observer) observer.disconnect();
        };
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
                    <div className="relative rounded-2xl p-1">
                        <Image
                            // src="/Delage_Pixelated_no_bg.png"
                            src="/Delage_Pixelated_no_bg.svg"
                            alt="DELAGE"
                            width={64}
                            height={43}
                            className="h-15 w-auto sm:h-18"
                            priority
                        />
                    </div>
                    <span className="font-pixel text-[0.8rem] text-[--text-primary] hidden sm:block" style={{ display: "none" }}>
                        DELAGE
                    </span>
                </button>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) =>
                        link.href.startsWith("/") ? (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="font-retro text-[1.25rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors cursor-pointer"
                            >
                                {link.label}
                            </Link>
                        ) : (
                            <button
                                key={link.href}
                                onClick={() => handleClick(link.href)}
                                className="font-retro text-[1.25rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors cursor-pointer"
                            >
                                {link.label}
                            </button>
                        )
                    )}
                </div>

                {/* Contact button */}
                <a
                    href="#contact"
                    onClick={(e) => {
                        e.preventDefault();
                        handleClick("#contact");
                    }}
                    className={`hidden md:block px-5 py-2 border-2 border-[--soft-periwinkle] text-[--soft-periwinkle] hover:bg-[--soft-periwinkle] hover:text-[--almond-cream] transition-all cursor-pointer font-pixel text-[0.65rem] ${contactVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                        }`}
                >
                    CONTACT
                </a>

                {/* Mobile toggle */}
                <button
                    className="md:hidden text-[--text-primary] cursor-pointer"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                >
                    {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div
                    className="md:hidden border-t-2 border-[--border-color] px-6 py-6 flex flex-col gap-4"
                    style={{ background: "#f1e3d3f0", backdropFilter: "blur(8px)" }}
                >
                    {navLinks.map((link) =>
                        link.href.startsWith("/") ? (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="font-retro text-[1.5rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors text-left cursor-pointer"
                                onClick={() => setMobileOpen(false)}
                            >
                                {">"} {link.label}
                            </Link>
                        ) : (
                            <button
                                key={link.href}
                                onClick={() => handleClick(link.href)}
                                className="font-retro text-[1.5rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors text-left cursor-pointer"
                            >
                                {">"} {link.label}
                            </button>
                        )
                    )}
                </div>
            )}
        </nav>
    );
}
