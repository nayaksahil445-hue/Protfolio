"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  X,
  CheckCircle2,
} from "lucide-react";
import { projects, projectCategories, type Project } from "@/data/projects";
import {
  AmbientCursor,
  BuilderCursor,
  SectionEyebrow,
  TypedHeadline,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

/* Stylized dark editorial artwork mockups for each project card */
function ProjectArtwork({ projectId }: { projectId: string }) {
  if (projectId === "face-recognition") {
    return (
      <div className="relative w-full h-full bg-[#120D12] overflow-hidden flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(240,78,55,0.28),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 canvas-grid-subtle opacity-60"
        />
        <div className="relative flex flex-col items-center gap-4">
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-xl border border-[#F04E37]/50 bg-[#0D0B0E]/70 flex items-center justify-center">
            <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#F04E37]" />
            <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#F04E37]" />
            <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#F04E37]" />
            <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#F04E37]" />

            <svg viewBox="0 0 80 80" className="w-20 h-20">
              <circle cx="40" cy="30" r="13" stroke="#F7F2EF" strokeWidth="1.5" strokeDasharray="3 3" fill="rgba(240,78,55,0.12)" />
              <path d="M18 66c0-11 9.5-18 22-18s22 7 22 18" stroke="#F04E37" strokeWidth="1.8" fill="none" />
              <line x1="8" y1="32" x2="72" y2="32" stroke="#22C55E" strokeWidth="1.2" opacity="0.85" />
            </svg>

            <span className="absolute -top-2.5 right-2 px-1.5 py-0.5 rounded bg-[#22C55E] text-[#0D0B0E] font-mono text-[8px] font-bold">
              MATCH 98.4%
            </span>
          </div>
          <svg viewBox="0 0 220 28" className="w-48 h-7 opacity-85">
            <path
              d="M0 16 L28 16 L38 6 L48 24 L60 12 L72 16 L108 16 L118 4 L128 22 L138 14 L152 16 L220 16"
              fill="none"
              stroke="#F04E37"
              strokeWidth="1.8"
            />
          </svg>
        </div>
      </div>
    );
  }

  if (projectId === "osp") {
    return (
      <div className="relative w-full h-full bg-[#110E14] overflow-hidden p-5 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(240,78,55,0.22),transparent_60%)]"
        />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F04E37]" />
            <span className="w-2 h-2 rounded-full bg-[#EAB308]/80" />
            <span className="w-2 h-2 rounded-full bg-[#22C55E]/80" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/30 px-2 py-0.5 rounded-full">
            1st Place · BPUT
          </span>
        </div>

        <div className="relative grid grid-cols-3 gap-2.5 my-3">
          {["Local Services", "Admin Panel", "Provider Match"].map((lbl, i) => (
            <div
              key={lbl}
              className="rounded-lg border border-white/[0.08] bg-[#0D0B0E]/80 p-3 flex flex-col gap-2"
            >
              <div
                className="w-6 h-1.5 rounded-full"
                style={{
                  backgroundColor:
                    i === 0 ? "#F04E37" : i === 1 ? "#3B82F6" : "#22C55E",
                }}
              />
              <div className="h-1.5 w-full rounded bg-white/10" />
              <div className="h-1.5 w-2/3 rounded bg-white/10" />
              <span className="font-mono text-[8px] text-[#B8ACA7] mt-1">
                {lbl}
              </span>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between font-mono text-[9px] text-[#7F726E] border-t border-white/[0.06] pt-2.5">
          <span>osp24.vercel.app</span>
          <span className="text-[#F04E37]">MySQL · Auth · Live</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#120F12] overflow-hidden p-5 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.22),transparent_60%)]"
      />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#F7F2EF]/80">
          Odisha Route Planner
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#EAB308] bg-[#EAB308]/10 border border-[#EAB308]/30 px-2 py-0.5 rounded-full">
          TechSpire Winner
        </span>
      </div>

      <svg viewBox="0 0 320 110" className="relative w-full h-24 my-1">
        <path
          d="M24 84 C 85 18, 155 96, 224 44 S 276 28, 300 32"
          fill="none"
          stroke="#F04E37"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />
        {[
          { x: 24, y: 84, label: "BBSR" },
          { x: 132, y: 58, label: "PURI" },
          { x: 224, y: 44, label: "KONARK" },
          { x: 298, y: 32, label: "CHILIKA" },
        ].map((pin) => (
          <g key={pin.label}>
            <circle cx={pin.x} cy={pin.y} r="5" fill="#F04E37" />
            <circle cx={pin.x} cy={pin.y} r="9" fill="none" stroke="#F04E37" strokeOpacity="0.45" />
            <text
              x={pin.x}
              y={pin.y + 19}
              textAnchor="middle"
              fill="#B8ACA7"
              fontSize="8"
              fontFamily="monospace"
            >
              {pin.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="relative flex items-center justify-between font-mono text-[9px] text-[#7F726E] border-t border-white/[0.06] pt-2.5">
        <span>Team Alpha Coders</span>
        <span className="text-[#A855F7]">Itinerary · Booking</span>
      </div>
    </div>
  );
}

const metricMeta: Record<
  string,
  { metric: string; metricSub: string; ctaLabel: string }
> = {
  osp: {
    metric: "1st",
    metricSub: "place, BPUT Exhibition 2025",
    ctaLabel: "Open live app",
  },
  "face-recognition": {
    metric: "Live",
    metricSub: "real-time AI face detection",
    ctaLabel: "Try live demo",
  },
  tourism: {
    metric: "1st",
    metricSub: "winner, TechSpire 1.0",
    ctaLabel: "View details",
  },
};

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const safeIndex = activeIndex % filtered.length;
  const activeProject = filtered[safeIndex];

  const prev = () =>
    setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setActiveIndex((i) => (i + 1) % filtered.length);

  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden"
    >
      <span id="projects" className="absolute -top-24" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full canvas-glow-coral blur-3xl opacity-55"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Motion"
          color="#F04E37"
          action="blocking out"
          delay={0.08}
          startOffset={{ x: -50, y: 26 }}
          className="absolute left-[44%] top-[8%]"
        />
        <BuilderCursor
          name="Cards"
          color="#22C55E"
          action="filling in"
          delay={0.4}
          startOffset={{ x: 40, y: -20 }}
          className="absolute right-[12%] top-[36%]"
        />

        <AmbientCursor
          name="Theme"
          color="#EAB308"
          driftX={26}
          driftY={-16}
          duration={10.5}
          delay={2.0}
          className="absolute left-[10%] top-[44%]"
        />
        <AmbientCursor
          name="Copy"
          color="#EC4899"
          driftX={-22}
          driftY={18}
          duration={12}
          delay={2.4}
          className="absolute right-[16%] bottom-[10%]"
        />

        {/* Header Row (matches video frames 00:14–00:16) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <SectionEyebrow number="03" label="Work" className="mb-4" />
            <TypedHeadline
              label="Heading"
              color="#3B82F6"
              builderName="Display"
              dims="440 × 168"
              delay={0.05}
              className="font-display uppercase text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.9] text-[#F7F2EF]"
            >
              THINGS I&apos;VE
              <br />
              <span className="text-[#F04E37]">BUILT.</span>
            </TypedHeadline>
          </div>

          <WireframeBox
            color="#3B82F6"
            label="Filter"
            dims="340 × 96"
            delay={0.25}
          >
            <div className="flex flex-col items-start lg:items-end gap-4">
              <p className="text-sm text-[#B8ACA7] max-w-[340px] lg:text-right leading-relaxed">
                Full-stack platforms, AI computer vision tools, and
                hackathon-winning web apps — shipped live.
              </p>
              <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#161117] border border-white/[0.08]">
                {projectCategories.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setActiveIndex(0);
                      }}
                      className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#F04E37] text-[#F7F2EF]"
                          : "text-[#B8ACA7] hover:text-[#F7F2EF]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </WireframeBox>
        </div>

        {/* Part A: Interactive Center-Spotlight Showcase Carousel */}
        <WireframeBox
          color="#F04E37"
          label="Showcase"
          dims="1240 × 440"
          builderName="Showcase"
          builderAction="laying out"
          delay={0.24}
          className="rounded-3xl"
        >
          <div className="relative flex items-center justify-center gap-5 py-6">
            {filtered.map((project, idx) => {
              const isActive = idx === safeIndex;
              return (
                <motion.div
                  key={project.id}
                  layout
                  onClick={() =>
                    isActive ? setModalProject(project) : setActiveIndex(idx)
                  }
                  animate={{
                    scale: isActive ? 1 : 0.88,
                    opacity: isActive ? 1 : 0.48,
                  }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={`cursor-pointer rounded-2xl overflow-hidden border transition-colors flex flex-col bg-[#130F14] ${
                    isActive
                      ? "w-full max-w-[540px] border-[#F04E37]/60 shadow-[0_24px_70px_rgba(0,0,0,0.65),0_0_40px_rgba(240,78,55,0.16)] z-20"
                      : "hidden md:flex w-[320px] border-white/[0.08] hover:border-white/[0.2] hover:opacity-80 z-10"
                  }`}
                >
                  <div className="h-[220px] sm:h-[250px] w-full border-b border-white/[0.06]">
                    <ProjectArtwork projectId={project.id} />
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display uppercase text-xl sm:text-2xl tracking-wide text-[#F7F2EF]">
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.06] text-[#F04E37] border border-[#F04E37]/25">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#B8ACA7] leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-[#D8CCC7]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous project"
                  className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#161117]/90 border border-white/[0.12] hover:border-[#F04E37] text-[#F7F2EF] items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project"
                  className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#161117]/90 border border-white/[0.12] hover:border-[#F04E37] text-[#F7F2EF] items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {filtered.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-2">
              {filtered.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${p.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex
                      ? "w-7 bg-[#F04E37]"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </WireframeBox>

        {/* Part B: Giant Metric Strip Cards (exact match to frames 00:20–00:22) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border-y border-white/[0.1] divide-y md:divide-y-0 md:divide-x divide-white/[0.1]">
          {projects.map((project, idx) => {
            const meta = metricMeta[project.id] ?? {
              metric: "Live",
              metricSub: project.category,
              ctaLabel: "View project",
            };

            return (
              <WireframeBox
                key={project.id}
                color={idx === 0 ? "#F04E37" : idx === 1 ? "#EAB308" : "#A855F7"}
                label={`Metric 0${idx + 1}`}
                dims="380 × 320"
                builderName={idx === 1 ? "Metrics" : undefined}
                builderAction="counting"
                delay={0.18 + idx * 0.14}
              >
                <div className="py-8 md:px-7 first:md:pl-0 last:md:pr-0 h-full flex flex-col justify-between gap-6 group">
                  <div>
                    <div className="font-display text-[clamp(3.2rem,5vw,4.4rem)] leading-[0.88] text-[#F7F2EF] group-hover:text-[#F04E37] transition-colors">
                      {meta.metric}
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] text-[#7F726E] pb-5 border-b border-white/[0.08]">
                      {meta.metricSub}
                    </div>

                    <h4 className="mt-5 text-base font-semibold text-[#F7F2EF]">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#B8ACA7]">
                      {project.longDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-[#B8ACA7]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F04E37] hover:bg-[#FF5F45] text-[#F7F2EF] text-[11px] font-semibold transition-colors"
                      >
                        {meta.ctaLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setModalProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F04E37] hover:bg-[#FF5F45] text-[#F7F2EF] text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        {meta.ctaLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/[0.12] hover:border-[#F04E37]/50 text-[#F7F2EF] text-[11px] font-medium transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </WireframeBox>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-[9998] bg-[#0D0B0E]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-[#141015] border border-white/[0.12] shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-[#0D0B0E]/80 border border-white/15 text-[#F7F2EF] flex items-center justify-center hover:border-[#F04E37] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-[210px] border-b border-white/[0.08]">
                <ProjectArtwork projectId={modalProject.id} />
              </div>

              <div className="p-6 sm:p-8 flex flex-col gap-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F04E37]">
                    {modalProject.category}
                  </span>
                  <h3 className="font-display uppercase text-3xl text-[#F7F2EF] mt-1">
                    {modalProject.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#B8ACA7] leading-relaxed">
                    {modalProject.longDescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7F726E] mb-2.5">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {modalProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#D8CCC7]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/[0.08]">
                  {modalProject.liveUrl && (
                    <a
                      href={modalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F04E37] hover:bg-[#FF5F45] text-[#F7F2EF] text-xs font-semibold transition-colors"
                    >
                      Open Live App
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {modalProject.githubUrl && (
                    <a
                      href={modalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.14] hover:border-[#F04E37]/50 text-[#F7F2EF] text-xs font-medium transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <span className="sr-only">Active project: {activeProject?.title}</span>
    </section>
  );
}
