"use client";

import { motion } from "framer-motion";
import {
  AmbientCursor,
  BuilderCursor,
  SectionEyebrow,
  TypedHeadline,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

const milestones = [
  {
    year: "2022–23",
    title: "ADIT Diploma (NIELIT)",
    desc: "Graduated with 81.67%. Mastered C, C++, Java, web fundamentals, DBMS, and computer networking.",
    tag: "Foundation",
    color: "#3B82F6",
    builder: "Content",
    nodeY: 132,
  },
  {
    year: "2023",
    title: "B.Tech CS & Data Science",
    desc: "Joined Bhubaneswar Engineering College (BPUT). Maintaining 8.00 / 10.0 CGPA focused on Full Stack & ML.",
    tag: "BEC · BPUT",
    color: "#A855F7",
    builder: "Copy",
    nodeY: 98,
  },
  {
    year: "2024",
    title: "LIT C Intern & Runner-Up",
    desc: "Completed Advanced C internship at LIT Bhubaneswar and placed 2nd in College Coding Competition.",
    tag: "Systems",
    color: "#EAB308",
    builder: "Theme",
    nodeY: 108,
  },
  {
    year: "2025",
    title: "BPUT 1st & TechSpire Winner",
    desc: "Won 1st Place with OSP, TechSpire 1.0 Hackathon with Team Alpha Coders, & AI/ML Intern at CTTC (Govt. of India).",
    tag: "Breakout",
    color: "#F04E37",
    builder: "Motion",
    nodeY: 54,
  },
  {
    year: "2026–27",
    title: "Final Year & Open to Roles",
    desc: "Building scalable full-stack & AI systems. Ready for software engineering & AI/ML internships and roles.",
    tag: "Now",
    color: "#22C55E",
    builder: "Deploy",
    nodeY: 26,
  },
];

const marqueeTech = [
  "REACT",
  "NEXT.JS",
  "NODE.JS",
  "PYTHON",
  "OPENCV",
  "MYSQL",
  "JAVA",
  "C / C++",
  "TYPESCRIPT",
  "TAILWIND",
  "FASTAPI",
  "DOCKER",
  "GIT & GITHUB",
  "VERCEL",
];

export default function EducationSection() {
  return (
    <section
      id="journey"
      className="relative py-24 sm:py-32 bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden"
    >
      <span id="education" className="absolute -top-24" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] right-[-6%] w-[520px] h-[520px] rounded-full canvas-glow-coral blur-3xl opacity-60"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Path"
          color="#F04E37"
          action="drawing"
          delay={0.12}
          startOffset={{ x: -44, y: 20 }}
          className="absolute left-[38%] top-[24%]"
        />
        <AmbientCursor
          name="Deploy"
          color="#22C55E"
          driftX={26}
          driftY={14}
          duration={9.5}
          delay={2.0}
          className="absolute right-[10%] top-[68%]"
        />
        <AmbientCursor
          name="Metrics"
          color="#EAB308"
          driftX={-20}
          driftY={18}
          duration={11}
          delay={2.4}
          className="absolute left-[18%] bottom-[22%]"
        />

        {/* Header Row (matches video frames 00:27–00:29) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <SectionEyebrow number="06" label="Journey & Education" className="mb-4" />
            <TypedHeadline
              label="Heading"
              color="#3B82F6"
              builderName="Display"
              dims="380 × 168"
              delay={0.05}
              className="font-display uppercase text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.9] text-[#F7F2EF]"
            >
              MY
              <br />
              <span className="text-[#F04E37]">JOURNEY.</span>
            </TypedHeadline>
          </div>

          <WireframeBox
            color="#3B82F6"
            label="Subtext"
            dims="340 × 56"
            builderName="Copy"
            builderAction="typing"
            delay={0.28}
          >
            <p className="text-sm sm:text-base text-[#B8ACA7] max-w-[340px] lg:text-right leading-relaxed">
              From my first diploma in IT to winning state-level hackathons and
              shipping AI-powered apps.
            </p>
          </WireframeBox>
        </div>

        {/* Signature Glowing Crimson Bezier Wave SVG (exact match to video frames 00:27–00:29) */}
        <div className="hidden lg:block relative w-full h-[160px] mb-2">
          <svg
            viewBox="0 0 1200 160"
            fill="none"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="journeyLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F04E37" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#F04E37" stopOpacity="1" />
                <stop offset="100%" stopColor="#FF7B54" stopOpacity="1" />
              </linearGradient>
              <filter id="glowLine" x="-10%" y="-40%" width="120%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <motion.path
              d="M 100 132 C 200 124, 240 100, 350 98 C 460 96, 510 112, 600 108 C 690 104, 740 58, 850 54 C 960 50, 1020 30, 1100 26"
              stroke="url(#journeyLineGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#glowLine)"
              initial={{ pathLength: 0, opacity: 0.25 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
            />

            {milestones.map((m, i) => {
              const cx = 100 + i * 250;
              return (
                <motion.g
                  key={m.year}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: 0.25 + i * 0.18 }}
                  style={{ transformOrigin: `${cx}px ${m.nodeY}px` }}
                >
                  <circle
                    cx={cx}
                    cy={m.nodeY}
                    r="11"
                    fill="#F04E37"
                    fillOpacity="0.18"
                  />
                  <circle
                    cx={cx}
                    cy={m.nodeY}
                    r="5.5"
                    fill="#F7F2EF"
                    stroke="#F04E37"
                    strokeWidth="2.5"
                  />
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* 5 Milestone Blueprint Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {milestones.map((m, idx) => (
            <WireframeBox
              key={m.year}
              color={m.color}
              label={m.year}
              dims="240 × 210"
              builderName={idx % 2 === 1 || idx === 4 ? m.builder : undefined}
              builderAction="filling in"
              delay={0.18 + idx * 0.14}
              className="rounded-2xl h-full"
            >
              <article className="canvas-card h-full rounded-2xl p-5 flex flex-col justify-between gap-4 relative group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-display text-2xl sm:text-3xl text-[#F04E37] leading-none">
                      {m.year}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[9px] uppercase tracking-wider text-[#B8ACA7]">
                      {m.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#F7F2EF] leading-snug">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8ACA7]">
                    {m.desc}
                  </p>
                </div>

                <div
                  className="h-[2px] w-10 rounded-full opacity-70 group-hover:w-full transition-all duration-500"
                  style={{ backgroundColor: m.color }}
                />
              </article>
            </WireframeBox>
          ))}
        </div>
      </div>

      {/* Infinite Tech Marquee Ticker with ambient cursors (matches frame 00:30) */}
      <div className="relative z-10 mt-20 border-y border-white/[0.08] bg-[#110D12]/80 py-5 overflow-hidden">
        <AmbientCursor
          name="Tokens"
          color="#22C55E"
          driftX={30}
          driftY={-6}
          duration={8}
          delay={0.8}
          className="absolute left-[18%] top-2"
        />
        <AmbientCursor
          name="Grid"
          color="#A855F7"
          driftX={-28}
          driftY={6}
          duration={9.5}
          delay={1.2}
          className="absolute right-[22%] bottom-2"
        />
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...marqueeTech, ...marqueeTech].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="inline-flex items-center gap-8 font-display uppercase text-2xl sm:text-3xl tracking-wider text-[#F7F2EF]/85"
            >
              <span>{tech}</span>
              <span className="w-2 h-2 rounded-full bg-[#F04E37] inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
