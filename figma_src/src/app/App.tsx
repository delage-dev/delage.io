import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { EducationSection } from "./components/EducationSection";
import { ResearchSection } from "./components/ResearchSection";
import { WorkSection } from "./components/WorkSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { NoiseSVG, NoiseOverlay } from "./components/RetroEffects";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Space Mono', monospace", background: "#f1e3d3" }}
    >
      <NoiseSVG />
      <NoiseOverlay />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ResearchSection />
      <WorkSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
