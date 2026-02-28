import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoImg from "figma:asset/6665606431ff172505f679ca24ba501e3fbc5e67.png";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Research", href: "#research" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b-2 border-[#2a2438]/15 shadow-sm"
          : "border-b-2 border-transparent"
      }`}
      style={{
        background: scrolled ? "#f1e3d3ee" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo — larger, black bg removed via mix-blend-mode */}
        <button
          onClick={() => handleClick("#hero")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div
            className="relative"
            style={{
              background: scrolled ? "#f1e3d3" : "#f1e3d3",
              borderRadius: "4px",
              padding: "2px",
            }}
          >
            <img
              src={logoImg}
              alt="DELAGE"
              className="h-14 w-auto sm:h-16"
              style={{
                imageRendering: "pixelated",
                mixBlendMode: "multiply",
              }}
            />
          </div>
          <span
            className="text-[#2a2438] hidden sm:block"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.7rem" }}
          >
            DELAGE
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="text-[#2a2438]/60 hover:text-[#8e7dbe] transition-colors cursor-pointer"
              style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Resume button */}
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); handleClick("#contact"); }}
          className="hidden md:block px-4 py-1.5 border-2 border-[#8e7dbe] text-[#8e7dbe] hover:bg-[#8e7dbe] hover:text-[#f1e3d3] transition-all cursor-pointer"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
        >
          CONTACT
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#2a2438] cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t-2 border-[#2a2438]/15 px-6 py-6 flex flex-col gap-4"
          style={{ background: "#f1e3d3f0", backdropFilter: "blur(8px)" }}
        >
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="text-[#2a2438]/70 hover:text-[#8e7dbe] transition-colors text-left cursor-pointer"
              style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
            >
              {">"} {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
