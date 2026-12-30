"use client";

import { Award, Trophy, Code2 } from "lucide-react";
import { experiences } from "@/data/experience";
import {
  AmbientCursor,
  BuilderCursor,
  SectionEyebrow,
  TypedHeadline,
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-[-8%] w-[520px] h-[520px] rounded-full canvas-glow-coral blur-3xl opacity-65"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Theme"
          color="#EAB308"
          action="blocking out"
          delay={0.08}
          startOffset={{ x: -46, y: 26 }}
          className="absolute left-[14%] top-[12%]"
        />
        <BuilderCursor
          name="Grid"
          color="#3B82F6"
          action="aligning"
          delay={0.38}
          startOffset={{ x: 40, y: 36 }}
          className="absolute right-[24%] top-[62%]"
        />

        <AmbientCursor
          name="Cards"
          color="#EC4899"
          driftX={22}
          driftY={14}
          duration={10}
          delay={2.0}
          className="absolute left-[46%] bottom-[8%]"
        />
        <AmbientCursor
          name="Data"
          color="#3B82F6"
          driftX={-18}
          driftY={18}
          duration={11.5}
          delay={2.3}
          className="absolute right-[8%] top-[36%]"
        />

        {/* Header Row (matches video frames 00:12–00:13) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <SectionEyebrow number="02" label="Internships" className="mb-4" />
            <TypedHeadline
              label="Heading"
              color="#3B82F6"
              builderName="Display"
              dims="460 × 168"
              delay={0.05}
              className="font-display uppercase text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.9] text-[#F7F2EF]"
            >
              MY
              <br />
              <span className="text-[#F04E37]">INTERNSHIPS.</span>
            </TypedHeadline>
          </div>

          <WireframeBox
            color="#A855F7"
            label="Subtext"
            dims="340 × 56"
            builderName="Copy"
            builderAction="typing"
            delay={0.28}
          >
            <p className="text-sm sm:text-base text-[#B8ACA7] max-w-[340px] lg:text-right leading-relaxed">
              Hands-on engineering experience from Govt. of India AI labs to
              systems programming in C.
            </p>
          </WireframeBox>
        </div>

        {/* 2-Column Blueprint Internship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internships.map((item, idx) => {
            const tags = internshipTags[item.id] ?? [];
            const borderColor = idx === 0 ? "#F04E37" : "#3B82F6";

            return (
              <WireframeBox
                key={item.id}
                color={borderColor}
                label={`Intern 0${idx + 1}`}
                dims="620 × 280"
                builderName={idx === 0 ? "Tone" : "Code"}
                builderAction="filling in"
                delay={0.2 + 0.18 * idx}
                className="rounded-2xl"
              >
                <article className="canvas-card h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden group">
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
        <WireframeBox
          color="#22C55E"
          label="Awards"
          dims="1240 × 104"
          builderName="Metrics"
          builderAction="laying out"
          delay={0.5}
          className="mt-8 rounded-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden">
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
          </div>
        </WireframeBox>
      </div>
    </section>
  );
}
