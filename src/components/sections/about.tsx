"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import {
  BuilderCursor,
  SectionEyebrow,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

interface AboutSectionProps {
  onOpenResume?: () => void;
}

const specs = [
  { label: "Studying", value: "B.Tech CS & DS, BEC (BPUT)" },
  { label: "Based in", value: "Bhubaneswar, Odisha" },
  { label: "Speaks", value: "English, Hindi, Odia" },
  { label: "Focus", value: "Full Stack & AI / ML" },
];

export default function AboutSection({ onOpenResume }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Ambient crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-10%] w-[540px] h-[540px] rounded-full canvas-glow-coral blur-3xl opacity-70"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionEyebrow number="01" label="About" className="mb-8" />

        {/* Live collaborating builder cursors */}
        <BuilderCursor
          name="Display"
          color="#EAB308"
          action="laying out"
          delay={0.2}
          startOffset={{ x: -30, y: 40 }}
          className="absolute left-[18%] top-[44%]"
        />
        <BuilderCursor
          name="Copy"
          color="#A855F7"
          action="polishing"
          delay={0.45}
          startOffset={{ x: 40, y: -26 }}
          className="absolute right-[10%] top-[18%]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading + Spec Table + Portrait Card */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight leading-[1.12] text-[#F7F2EF]"
            >
              Background &amp;
              <br />
              approach
            </motion.h2>

            {/* Hairline Metadata Spec Table (matches video frames 00:08–00:09) */}
            <WireframeBox color="#3B82F6" label="Spec" dims="420 × 210" delay={0.1}>
              <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {specs.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7F726E] shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-[#F7F2EF] font-medium text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </WireframeBox>

            {/* Framed Portrait Card */}
            <WireframeBox
              color="#F04E37"
              label="Media"
              dims="4:3"
              delay={0.2}
              className="rounded-2xl"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-[#141015] group">
                <Image
                  src={siteConfig.profileImage}
                  alt={`${siteConfig.name} portrait`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105 brightness-[0.94] contrast-[1.06] saturate-[0.82]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0B0E]/75 via-transparent to-[#F04E37]/10"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#F7F2EF]/90">
                  <span className="px-2.5 py-1 rounded-full bg-[#0D0B0E]/75 backdrop-blur-md border border-white/10">
                    BEC · BPUT · &apos;27
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D0B0E]/75 backdrop-blur-md border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    Available
                  </span>
                </div>
              </div>
            </WireframeBox>
          </div>

          {/* Right Column: Editorial Statement with Coral Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-center lg:pt-2 gap-8">
            <WireframeBox color="#A855F7" label="Story" dims="720 × auto" delay={0.15}>
              <p className="text-[1.45rem] sm:text-[1.85rem] lg:text-[2.15rem] leading-[1.32] tracking-[-0.015em] text-[#F7F2EF]/95 font-normal">
                I&apos;m passionate about{" "}
                <span className="font-semibold text-[#F04E37]">
                  Full Stack Development
                </span>
                ,{" "}
                <span className="font-semibold text-[#F04E37]">
                  Artificial Intelligence
                </span>
                , and{" "}
                <span className="font-semibold text-[#F04E37]">
                  Computer Vision
                </span>
                . I enjoy working with Python and modern web stacks, exploring
                data, and building{" "}
                <span className="font-semibold text-[#F04E37]">
                  intelligent software
                </span>{" "}
                that solves real-world problems. I&apos;m continuously learning
                to turn{" "}
                <span className="font-semibold text-[#F04E37]">
                  bold ideas into meaningful products.
                </span>
              </p>
            </WireframeBox>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-sm sm:text-base leading-relaxed text-[#B8ACA7] max-w-[64ch]"
            >
              I started by mastering core programming in C and Java, then fell
              in love with shipping real products. I founded{" "}
              <strong className="text-[#F7F2EF] font-medium">
                Odisha Service Point (OSP)
              </strong>{" "}
              — winning 1st Place at the BPUT Project Exhibition 2025 — and led
              Team Alpha Coders to victory at the{" "}
              <strong className="text-[#F7F2EF] font-medium">
                TechSpire 1.0 Hackathon
              </strong>{" "}
              at NIT Bhubaneswar. Certified in AI &amp; ML (CTTC, Govt. of
              India) and Advanced C (LIT Bhubaneswar), and attended the
              &ldquo;AI on Wheels&rdquo; seminar at the Siemens Centre of
              Excellence.
            </motion.p>

            {/* Clean inline links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F04E37] hover:bg-[#FF5F45] text-[#F7F2EF] text-xs font-semibold transition-all cursor-pointer shadow-[0_8px_24px_rgba(240,78,55,0.3)]"
              >
                <FileText className="w-3.5 h-3.5" />
                View Full Resume
              </button>
              <a
                href={siteConfig.linkedinClean}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.12] hover:border-[#F04E37]/50 text-[#F7F2EF] text-xs font-medium transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F04E37]" />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.12] hover:border-[#F04E37]/50 text-[#F7F2EF] text-xs font-medium transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F04E37]" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
