"use client";

import { motion } from "framer-motion";
import {
  BuilderCursor,
  SectionEyebrow,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

const milestones = [
  {
    year: "2022–23",
    title: "ADIT Diploma (NIELIT)",
    desc: "Graduated with 81.67%. Mastered C, C++, Java, web fundamentals, DBMS, and computer networking.",
    tag: "Foundation",
    color: "#3B82F6",
    nodeY: 132,
  },
  {
    year: "2023",
    title: "B.Tech CS & Data Science",
    desc: "Joined Bhubaneswar Engineering College (BPUT). Maintaining 8.00 / 10.0 CGPA focused on Full Stack & ML.",
    tag: "BEC · BPUT",
    color: "#A855F7",
    nodeY: 98,
  },
  {
    year: "2024",
    title: "LIT C Intern & Runner-Up",
    desc: "Completed Advanced C internship at LIT Bhubaneswar and placed 2nd in College Coding Competition.",
    tag: "Systems",
    color: "#EAB308",
    nodeY: 108,
  },
  {
    year: "2025",
    title: "BPUT 1st & TechSpire Winner",
    desc: "Won 1st Place with OSP, TechSpire 1.0 Hackathon with Team Alpha Coders, & AI/ML Intern at CTTC (Govt. of India).",
    tag: "Breakout",
    color: "#F04E37",
    nodeY: 54,
  },
  {
    year: "2026–27",
    title: "Final Year & Open to Roles",
    desc: "Building scalable full-stack & AI systems. Ready for software engineering & AI/ML internships and roles.",
    tag: "Now",
    color: "#22C55E",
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
      {/* Keep legacy #education anchor working */}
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
          delay={0.2}
          startOffset={{ x: -30, y: 20 }}
          className="absolute left-[38%] top-[24%]"
        />
        <BuilderCursor
          name="Deploy"
          color="#22C55E"
          action="shipping"
          delay={0.5}
          startOffset={{ x: 26, y: 26 }}
          className="absolute right-[10%] top-[68%]"
        />

        {/* Header Row (matches video frame 00:29) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <SectionEyebrow number="06" label="Journey & Education" className="mb-4" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="font-display uppercase text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.9] text-[#F7F2EF]"
            >
              MY
              <br />
              <span className="text-[#F04E37]">JOURNEY.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-sm sm:text-base text-[#B8ACA7] max-w-[340px] lg:text-right leading-relaxed"
          >
            From my first diploma in IT to winning state-level hackathons and
            shipping AI-powered apps.
          </motion.p>
        </div>

        {/* Signature Glowing Crimson Bezier Wave SVG (exact nod to video frame 00:29) */}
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

            {/* Glowing animated wave path */}
            <motion.path
              d="M 100 132 C 200 124, 240 100, 350 98 C 460 96, 510 112, 600 108 C 690 104, 740 58, 850 54 C 960 50, 1020 30, 1100 26"
              stroke="url(#journeyLineGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#glowLine)"
              initial={{ pathLength: 0, opacity: 0.2 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Milestone dots seated on the curve */}
            {milestones.map((m, i) => {
              const cx = 100 + i * 250;
              return (
                <motion.g
                  key={m.year}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: 0.25 + i * 0.16 }}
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

        {/* 5 Milestone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {milestones.map((m, idx) => (
            <WireframeBox
              key={m.year}
              color={m.color}
              delay={idx * 0.1}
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

      {/* Infinite Tech Marquee Ticker (exact match to video frame 00:31) */}
      <div className="relative z-10 mt-20 border-y border-white/[0.08] bg-[#110D12]/80 py-5 overflow-hidden">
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
