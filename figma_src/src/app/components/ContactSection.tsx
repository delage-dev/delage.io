import { motion } from "motion/react";
import { GlitchText, RetroWindow, PixelDivider, SquareGrid } from "./RetroEffects";
import { useState } from "react";
import { Mail, MapPin, Github, Linkedin, Twitter, Send } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 px-6" style={{ background: "#f1e3d3" }}>
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span
            className="text-[#d88c9a] tracking-[0.2em] uppercase mb-3 block"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
          >
            {"// CONTACT"}
          </span>
          <GlitchText
            as="h2"
            className="text-[#2a2438] mb-4"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "1.2rem", lineHeight: 1.8 }}
          >
            Let's Connect
          </GlitchText>
          <p
            className="text-[#2a2438]/50 mb-12 max-w-xl"
            style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
          >
            Interested in collaborating, have a question, or just want to say hi?
          </p>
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
              {[
                { icon: Mail, label: "Email", value: "alex@example.com", href: "mailto:alex@example.com", color: "#d88c9a" },
                { icon: MapPin, label: "Location", value: "San Francisco, CA", color: "#99c1b9" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 border-2 flex items-center justify-center"
                    style={{ borderColor: item.color + "50", background: item.color + "15" }}
                  >
                    <item.icon size={16} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p
                      className="text-[#2a2438]/40"
                      style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.35rem" }}
                    >
                      {item.label.toUpperCase()}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[#2a2438]/70 hover:text-[#8e7dbe] transition-colors"
                        style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p
                        className="text-[#2a2438]/70"
                        style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                      >
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="mt-8">
              <p
                className="text-[#2a2438]/40 mb-4"
                style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.4rem" }}
              >
                FIND ME ONLINE
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: Github, href: "https://github.com", color: "#8e7dbe" },
                  { icon: Linkedin, href: "https://linkedin.com", color: "#99c1b9" },
                  { icon: Twitter, href: "https://twitter.com", color: "#d88c9a" },
                ].map((social, idx) => (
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
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[
                { value: "5+", label: "YEARS", color: "#8e7dbe" },
                { value: "12", label: "PROJECTS", color: "#d88c9a" },
                { value: "3", label: "PAPERS", color: "#99c1b9" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 border-2 border-[#2a2438]/10 bg-[#f7efe6dd]"
                  style={{ 
                    boxShadow: `3px 3px 0px ${stat.color}20`,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <p
                    className="text-[#2a2438]"
                    style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.9rem" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-[#2a2438]/30 mt-1"
                    style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.3rem" }}
                  >
                    {stat.label}
                  </p>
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
                  <label
                    className="block text-[#2a2438]/50 mb-2"
                    style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.4rem" }}
                  >
                    NAME
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f1e3d3] border-2 border-[#2a2438]/15 text-[#2a2438] placeholder-[#2a2438]/25 focus:outline-none focus:border-[#8e7dbe]/50 transition-colors"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                    placeholder="> enter your name..."
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-[#2a2438]/50 mb-2"
                    style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.4rem" }}
                  >
                    EMAIL
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f1e3d3] border-2 border-[#2a2438]/15 text-[#2a2438] placeholder-[#2a2438]/25 focus:outline-none focus:border-[#8e7dbe]/50 transition-colors"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                    placeholder="> you@email.com"
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-[#2a2438]/50 mb-2"
                    style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.4rem" }}
                  >
                    MESSAGE
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 bg-[#f1e3d3] border-2 border-[#2a2438]/15 text-[#2a2438] placeholder-[#2a2438]/25 focus:outline-none focus:border-[#8e7dbe]/50 transition-colors resize-none"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                    placeholder="> tell me about your project..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-[#8e7dbe] text-[#f1e3d3] border-2 border-[#8e7dbe] flex items-center justify-center gap-2 transition-colors hover:bg-[#7a6aaa] cursor-pointer"
                  style={{
                    fontFamily: "'Press Start 2P', cursive",
                    fontSize: "0.5rem",
                    boxShadow: "4px 4px 0px #2a243820",
                  }}
                >
                  {sent ? (
                    "MESSAGE SENT!"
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