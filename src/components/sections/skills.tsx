"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import {
  BuilderCursor,
  SectionEyebrow,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

const categoryDescriptions: Record<string, string> = {
  Frontend: "Modern, responsive interfaces that feel fast and crisp on every screen.",
  Backend: "REST APIs, relational schemas, and server logic built to scale cleanly.",
  Programming: "Strong fundamentals in Python, Java, and low-level C systems.",
  "AI & Data Science": "Computer vision pipelines, supervised ML models, and analytics.",
  "Tools & DevOps": "Version control, CI workflows, and cloud deployments on Vercel.",
};

const coreCategory = {
  title: "Core & Cloud",
  color: "#F04E37",
  description: "Full-stack architecture, hackathon prototyping, and deployment tooling.",
  skills: [
    { name: "FastAPI", level: 74 },
    { name: "Docker", level: 70 },
    { name: "Firebase", level: 78 },
    { name: "Vercel", level: 92 },
    { name: "REST APIs", level: 85 },
    { name: "Data Structures", level: 82 },
  ],
};

export default function SkillsSection() {
  const cards = [
    ...skillCategories.map((cat) => ({
      title: cat.title,
      color: cat.color,
      description: categoryDescriptions[cat.title] ?? "Production-ready skills applied in live projects.",
      skills: cat.skills.map((s) => ({ name: s.name, level: s.level })),
    })),
    coreCategory,
  ];

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[24%] left-[-8%] w-[460px] h-[460px] rounded-full canvas-glow-coral blur-3xl opacity-55"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Content"
          color="#EAB308"
          action="filling in"
          delay={0.2}
          startOffset={{ x: -32, y: 24 }}
          className="absolute right-[12%] top-[56%]"
        />
        <BuilderCursor
          name="Tokens"
          color="#3B82F6"
          action="styling"
          delay={0.42}
          startOffset={{ x: 26, y: -20 }}
          className="absolute left-[40%] top-[18%]"
        />

        {/* Header Row (matches video frame 00:24) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <SectionEyebrow number="04" label="Skills" className="mb-4" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="font-display uppercase text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.9] text-[#F7F2EF]"
            >
              THE
              <br />
              <span className="text-[#F04E37]">TOOLKIT.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-sm sm:text-base text-[#B8ACA7] max-w-[360px] lg:text-right leading-relaxed"
          >
            Python for AI, Java &amp; C for fundamentals, React &amp; Node.js
            for full-stack products that ship cleanly.
          </motion.p>
        </div>

        {/* 3x2 Hairline Bordered Grid (matches video frame 00:24) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/[0.1] rounded-2xl overflow-hidden bg-white/[0.08] gap-px">
          {cards.map((cat, idx) => (
            <WireframeBox
              key={cat.title}
              color={idx % 3 === 0 ? "#F04E37" : idx % 3 === 1 ? "#A855F7" : "#22C55E"}
              delay={idx * 0.06}
              className="bg-[#110D12] hover:bg-[#161118] transition-colors h-full"
            >
              <div className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6 group">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[#F7F2EF] group-hover:text-[#F04E37] transition-colors">
                      {cat.title}
                    </h3>
                    <span className="font-mono text-[10px] text-[#7F726E]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8ACA7]">
                    {cat.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={`${skill.name}: ${skill.level}%`}
                      className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#F04E37]/45 hover:text-[#F7F2EF] font-mono text-[11px] text-[#D8CCC7] transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </WireframeBox>
          ))}
        </div>
      </div>
    </section>
  );
}
