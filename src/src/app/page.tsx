"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { EducationSection } from "@/components/EducationSection";
import { WorkSection } from "@/components/WorkSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { NoiseSVG, NoiseOverlay } from "@/components/RetroEffects";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "var(--font-mono)", background: "var(--bg-primary)" }}>
      <NoiseSVG />
      <NoiseOverlay />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
