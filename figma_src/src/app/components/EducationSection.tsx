import { RetroWindow, GlitchText, SquareGrid } from "./RetroEffects";
import { Award, BookOpen } from "lucide-react";

const education = [
  {
    degree: "M.S. in Computer Science",
    school: "Stanford University",
    period: "2020 - 2022",
    gpa: "3.92 / 4.0",
    focus: "Specialization in Systems & Machine Learning",
    courses: ["Distributed Systems", "Advanced OS", "Deep Learning", "Compilers"],
    achievements: ["Teaching Assistant for CS 140 (Operating Systems)", "Dean's List all quarters"],
    color: "#8e7dbe",
  },
  {
    degree: "B.S. in Computer Science",
    school: "University of Michigan",
    period: "2016 - 2020",
    gpa: "3.87 / 4.0",
    focus: "Minor in Mathematics",
    courses: ["Algorithms", "Computer Architecture", "Databases", "Linear Algebra"],
    achievements: [
      "Summa Cum Laude",
      "Undergraduate Research Fellow",
      "ACM Programming Contest — Regional Finalist",
    ],
    color: "#99c1b9",
  },
];

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 px-6" style={{ background: "#f1e3d3" }}>
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto">
        <span
          className="text-[#99c1b9] tracking-[0.2em] uppercase mb-3 block"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
        >
          {"// EDUCATION"}
        </span>
        <GlitchText
          as="h2"
          className="text-[#2a2438] mb-4"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "1.2rem", lineHeight: 1.8 }}
        >
          Academic Background
        </GlitchText>
        <p
          className="text-[#2a2438]/50 mb-12 max-w-xl"
          style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
        >
          A strong foundation in theory and practice from top-tier institutions.
        </p>

        <div className="space-y-8">
          {education.map((edu, i) => (
            <RetroWindow
              key={edu.degree}
              title={edu.school.toLowerCase().replace(/\s/g, "_") + ".edu"}
              accentColor={edu.color}
            >
              <div className="p-5 md:p-7">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                  <div>
                    <h3
                      className="text-[#2a2438]"
                      style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.6rem", lineHeight: 2 }}
                    >
                      {edu.degree}
                    </h3>
                    <p
                      className="mt-1"
                      style={{ color: edu.color, fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}
                    >
                      {edu.school}
                    </p>
                    <p
                      className="text-[#2a2438]/40"
                      style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                    >
                      {edu.focus}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className="text-[#2a2438]/50"
                      style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                    >
                      {edu.period}
                    </span>
                    <p
                      className="text-[#2a2438]/40"
                      style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.45rem" }}
                    >
                      GPA: {edu.gpa}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen size={13} style={{ color: edu.color }} />
                      <span
                        className="text-[#2a2438]/60"
                        style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.4rem" }}
                      >
                        KEY COURSES
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.courses.map((c) => (
                        <span
                          key={c}
                          className="px-2.5 py-1 border-2 text-[#2a2438]/50"
                          style={{
                            borderColor: edu.color + "40",
                            background: edu.color + "10",
                            fontFamily: "'VT323', monospace",
                            fontSize: "0.95rem",
                          }}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Award size={13} style={{ color: edu.color }} />
                      <span
                        className="text-[#2a2438]/60"
                        style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.4rem" }}
                      >
                        ACHIEVEMENTS
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {edu.achievements.map((a) => (
                        <li
                          key={a}
                          className="text-[#2a2438]/50 flex items-start gap-2"
                          style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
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
          ))}
        </div>
      </div>
    </section>
  );
}