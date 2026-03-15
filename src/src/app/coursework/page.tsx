"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowLeft, Target, Lightbulb, Code } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  NoiseSVG,
  NoiseOverlay,
  SquareGrid,
  SectionLabel,
  SectionHeading,
  SectionDescription,
  PixelDivider,
} from "@/components/RetroEffects";
import { coursework, type Course, type CourseProject, palette } from "@/data/siteData";

/* ─── Lightbox ─── */
function Lightbox({
  src,
  alt,
  caption,
  onClose,
}: {
  src: string;
  alt: string;
  caption: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2a243899] backdrop-blur-sm cursor-pointer"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative max-w-[90vw] max-h-[90vh] cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="max-w-full max-h-[80vh] object-contain border-2 border-[--border-color]"
          style={{ background: "var(--bg-card)" }}
        />
        <p className="font-retro text-[1.1rem] text-[--almond-cream] text-center mt-3 max-w-lg mx-auto">
          {caption}
        </p>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 border-2 border-[--border-color] bg-[--bg-card] font-pixel text-[0.5rem] text-[--text-primary] hover:bg-[--old-rose] hover:text-[--almond-cream] transition-colors cursor-pointer flex items-center justify-center"
        >
          X
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ─── Project figure — natural aspect ratio, shown inline ─── */
function ProjectFigure({
  image,
  color,
}: {
  image: CourseProject["image"];
  color: string;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!image) return null;

  return (
    <>
      <figure
        className="border-2 border-[--border-color] cursor-pointer group overflow-hidden"
        style={{ boxShadow: `2px 2px 0px ${color}20` }}
        onClick={() => setLightboxOpen(true)}
      >
        <div className="relative overflow-hidden bg-[--bg-primary]">
          <Image
            src={image.src}
            alt={image.alt}
            width={800}
            height={600}
            className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
            style={{ imageRendering: "auto" }}
            sizes="(max-width: 768px) 100vw, 45vw"
          />
        </div>
        <figcaption
          className="px-3 py-2 border-t border-[--border-light] font-retro text-[0.9rem] text-[--text-faint] leading-tight"
          style={{ background: "var(--bg-card)" }}
        >
          {image.caption}
        </figcaption>
      </figure>

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            src={image.src}
            alt={image.alt}
            caption={image.caption}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Project card with side-by-side layout ─── */
function ProjectCard({
  project,
  color,
  index,
}: {
  project: CourseProject;
  color: string;
  index: number;
}) {
  const hasImage = !!project.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="border-2 border-[--border-color] overflow-hidden"
      style={{
        background: "var(--bg-primary)",
        opacity: 0.95,
        boxShadow: `2px 2px 0px ${color}20`,
      }}
    >
      <div className="p-5">
        <h5
          className="font-pixel text-[0.55rem] text-[--text-primary] mb-3"
          style={{ lineHeight: 1.8 }}
        >
          {project.name}
        </h5>

        {/* Two-column: text + figure on md+, stacked on mobile */}
        <div className={hasImage ? "md:grid md:grid-cols-[1fr_45%] md:gap-6" : ""}>
          {/* Text column */}
          <div>
            <p
              className="font-retro text-[1.05rem] text-[--text-muted] mb-4"
              style={{ lineHeight: 1.6 }}
            >
              {project.description}
            </p>

            {/* Technical details */}
            <div className="mb-4">
              <p className="font-pixel text-[0.4rem] text-[--text-faint] mb-2">
                TECHNICAL HIGHLIGHTS
              </p>
              <div className="space-y-2">
                {project.technicalDetails.map((detail, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="font-retro text-[0.9rem] text-[--text-ghost] shrink-0">
                      &gt;
                    </span>
                    <p className="font-retro text-[0.95rem] text-[--text-muted] flex-1" style={{ lineHeight: 1.5 }}>
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Figure column — shown on mobile between text and outcome */}
          {hasImage && (
            <div className="mb-4 md:mb-0 md:self-start md:sticky md:top-24">
              <ProjectFigure image={project.image} color={color} />
            </div>
          )}
        </div>

        {/* Outcome box — full width below both columns */}
        <div
          className="px-4 py-3 border-2"
          style={{
            borderColor: color + "40",
            background: color + "15",
          }}
        >
          <p className="font-pixel text-[0.35rem] mb-1" style={{ color }}>
            OUTCOME
          </p>
          <p className="font-retro text-[1rem] text-[--text-muted]" style={{ lineHeight: 1.5 }}>
            {project.outcome}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Course card ─── */
function CourseCard({ course, defaultOpen }: { course: Course; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="border-2 border-[--border-color] overflow-hidden hover:border-[--text-ghost] transition-all"
        style={{
          boxShadow: `4px 4px 0px ${course.color}30`,
          backdropFilter: "blur(8px)",
          background: "var(--bg-card)",
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 border-b-2 border-[--border-color]"
          style={{ background: course.color + "30" }}
        >
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 border border-[--text-ghost] bg-[--old-rose]" />
            <div className="w-2.5 h-2.5 border border-[--text-ghost] bg-[--soft-apricot]" />
            <div className="w-2.5 h-2.5 border border-[--text-ghost] bg-[--muted-teal]" />
          </div>
          <span className="font-pixel text-[0.5rem] text-[--text-muted] ml-1 select-none">
            {course.code.toLowerCase().replace(/\s/g, "")}_{course.id}
          </span>
        </div>

        {/* Clickable header */}
        <button
          onClick={() => setOpen(!open)}
          className="w-full text-left cursor-pointer transition-colors"
        >
          <div className="flex items-start gap-4 p-5 md:p-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span
                      className="inline-block px-2.5 py-1 border-2 font-pixel text-[0.45rem]"
                      style={{
                        borderColor: course.color,
                        background: course.color + "20",
                        color: course.color,
                      }}
                    >
                      {course.code}
                    </span>
                    <span className="font-retro text-[1rem] text-[--text-faint]">
                      {course.semester}
                    </span>
                    {course.ongoing && (
                      <span className="font-pixel text-[0.4rem] px-2 py-0.5 bg-[--muted-teal] text-[--almond-cream] cursor-blink">
                        IN PROGRESS
                      </span>
                    )}
                  </div>
                  <h3
                    className="font-pixel text-[0.55rem] sm:text-[0.65rem] text-[--text-primary] mb-1"
                    style={{ lineHeight: 1.8 }}
                  >
                    {course.name}
                  </h3>
                </div>

                <motion.div
                  animate={{ rotate: open ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0 mt-1"
                >
                  <ChevronDown size={24} style={{ color: course.color }} />
                </motion.div>
              </div>

              {/* Description always visible */}
              <p className="font-retro text-[1.05rem] text-[--text-muted]" style={{ lineHeight: 1.5 }}>
                {course.description}
              </p>
            </div>
          </div>
        </button>

        {/* Expandable content */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="border-t-2 border-[--border-color] p-5 md:p-6 space-y-8">
                {/* Learning Objectives */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Target size={16} style={{ color: course.color }} />
                    <h4 className="font-pixel text-[0.5rem] text-[--text-primary]">
                      LEARNING OBJECTIVES
                    </h4>
                  </div>
                  <div className="grid gap-3">
                    {course.objectives.map((objective, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 border-2 border-[--border-light]"
                        style={{ background: "var(--bg-primary)", opacity: 0.6 }}
                      >
                        <div
                          className="w-2 h-2 mt-1.5 shrink-0"
                          style={{ background: course.color }}
                        />
                        <p className="font-retro text-[1rem] text-[--text-muted] flex-1" style={{ lineHeight: 1.6 }}>
                          {objective}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb size={16} style={{ color: course.color }} />
                    <h4 className="font-pixel text-[0.5rem] text-[--text-primary]">
                      KEY TOPICS
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1.5 border-2 font-retro text-[0.95rem] text-[--text-muted]"
                        style={{
                          borderColor: course.color + "40",
                          background: course.color + "10",
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Major Projects */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Code size={16} style={{ color: course.color }} />
                    <h4 className="font-pixel text-[0.5rem] text-[--text-primary]">
                      MAJOR PROJECTS
                    </h4>
                  </div>
                  <div className="space-y-6">
                    {course.projects.map((project, i) => (
                      <ProjectCard
                        key={i}
                        project={project}
                        color={course.color}
                        index={i}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ─── Stats bar ─── */
function CourseworkStats() {
  const stats = [
    { val: "11", label: "COURSES", color: palette.softPeriwinkle },
    { val: "3.40", label: "GPA", color: palette.oldRose },
    { val: "ML", label: "SPECIALIZATION", color: palette.mutedTeal },
  ];

  return (
    <div className="flex flex-wrap gap-4 mb-12">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-center gap-3 px-4 py-3 border-2 border-[--border-color]"
          style={{ background: "var(--bg-card)", boxShadow: `3px 3px 0px ${s.color}20` }}
        >
          <span className="font-pixel text-[0.8rem]" style={{ color: s.color }}>
            {s.val}
          </span>
          <span className="font-retro text-[1rem] text-[--text-faint]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Main page ─── */
export default function CourseworkPage() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "var(--font-mono)", background: "var(--bg-primary)" }}>
      <NoiseSVG />
      <NoiseOverlay />

      {/* Top bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 border-b-2 border-[--border-color] shadow-sm"
        style={{ background: "#f1e3d3ee", backdropFilter: "blur(8px)" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-retro text-[1.1rem] text-[--text-muted] hover:text-[--soft-periwinkle] transition-colors"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
          <span className="font-pixel text-[0.5rem] text-[--text-faint]">
            // COURSEWORK
          </span>
        </div>
      </div>

      {/* Hero section */}
      <section className="relative px-6 pt-28 pb-16" style={{ background: "var(--bg-secondary)" }}>
        <SquareGrid />
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel color="#8e7dbe">{`// MASTER'S_COURSEWORK`}</SectionLabel>
            <SectionHeading>Georgia Tech OMSCS</SectionHeading>
            <SectionDescription>
              11 courses spanning systems, algorithms, machine learning, and AI.
              Click on each course to explore objectives, projects, and technical
              implementations with visual documentation.
            </SectionDescription>

            <CourseworkStats />
          </motion.div>
        </div>
      </section>

      {/* Courses list */}
      <section className="relative px-6 py-12" style={{ background: "var(--bg-primary)" }}>
        <SquareGrid />
        <div className="relative max-w-6xl mx-auto">
          <PixelDivider color={palette.softPeriwinkle} />

          <div className="space-y-6 mt-8">
            {coursework.map((course, i) => (
              <CourseCard key={course.id} course={course} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
