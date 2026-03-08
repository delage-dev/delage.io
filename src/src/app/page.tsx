"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { EducationSection } from "@/components/EducationSection";
import { ResearchSection } from "@/components/ResearchSection";
import { WorkSection } from "@/components/WorkSection";
import { ProjectsSection } from "@/components/ProjectsSection";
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
        <EducationSection />
        <ResearchSection />
        <WorkSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
