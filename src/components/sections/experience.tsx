"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Code2 } from "lucide-react";
import { experiences } from "@/data/experience";
import {
  BuilderCursor,
  SectionEyebrow,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

const internshipTags: Record<string, string[]> = {
  "cttc-2025": ["Python", "Supervised ML", "Model Eval", "AI Apps"],
  "lit-2024": ["C", "Pointers", "Data Structures", "Memory"],
};

export default function ExperienceSection() {
  const internships = experiences.filter((e) => e.type === "internship");
  const achievements = experiences.filter(
    (e) => e.type === "achievement" || e.type === "hackathon"
  );

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle right crimson ember glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-[-8%] w-[520px] h-[520px] rounded-full canvas-glow-coral blur-3xl opacity-65"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Theme"
          color="#EAB308"
          action="framing"
          delay={0.18}
          startOffset={{ x: -30, y: 20 }}
          className="absolute left-[14%] top-[12%]"
        />
        <BuilderCursor
          name="Grid"
          color="#3B82F6"
          action="aligning"
          delay={0.4}
          startOffset={{ x: 24, y: 36 }}
          className="absolute right-[26%] top-[68%]"
        />

        {/* Header Row (matches video frame 00:13) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <SectionEyebrow number="02" label="Internships" className="mb-4" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="font-display uppercase text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.9] text-[#F7F2EF]"
            >
              MY
              <br />
              <span className="text-[#F04E37]">INTERNSHIPS.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-sm sm:text-base text-[#B8ACA7] max-w-[340px] lg:text-right leading-relaxed"
          >
            Hands-on engineering experience from Govt. of India AI labs to
            systems programming in C.
          </motion.p>
        </div>

        {/* 2-Column Internship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internships.map((item, idx) => {
            const tags = internshipTags[item.id] ?? [];
            const borderColor = idx === 0 ? "#F04E37" : "#3B82F6";

            return (
              <WireframeBox
                key={item.id}
                color={borderColor}
                label={`Intern 0${idx + 1}`}
                dims="fill"
                delay={0.12 * idx}
                className="rounded-2xl"
              >
                <article className="canvas-card h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden group">
                  {/* Subtle top accent line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: `linear-gradient(90deg, ${borderColor}, transparent)`,
                    }}
                  />

                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F04E37]">
                          {item.period}
                        </span>
                        <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold text-[#F7F2EF] leading-snug group-hover:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#B8ACA7]">
                          {item.organization}
                        </p>
                      </div>
                      <span className="shrink-0 w-9 h-9 rounded-full border border-white/[0.1] bg-[#0D0B0E] flex items-center justify-center font-mono text-xs text-[#F04E37]">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#B8ACA7] mt-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/[0.06]">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-[#D8CCC7]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </WireframeBox>
            );
          })}
        </div>

        {/* Recognition & Hackathon Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden"
        >
          {achievements.map((ach, idx) => {
            const Icon = idx === 0 ? Trophy : idx === 1 ? Award : Code2;
            return (
              <div
                key={ach.id}
                className="bg-[#110D12] p-5 sm:p-6 flex items-start gap-3.5 hover:bg-[#161118] transition-colors"
              >
                <div className="p-2 rounded-lg bg-[#F04E37]/12 border border-[#F04E37]/25 text-[#F04E37] shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F726E]">
                    {ach.period}
                  </div>
                  <h4 className="text-sm font-semibold text-[#F7F2EF] mt-0.5 leading-snug">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-[#B8ACA7] mt-1 leading-relaxed">
                    {ach.organization}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
