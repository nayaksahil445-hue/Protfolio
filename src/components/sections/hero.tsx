"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { stats } from "@/data/experience";
import AnimatedCounter from "@/components/ui/animated-counter";

interface HeroSectionProps {
  onOpenResume?: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#0D0B0E] flex flex-col justify-between"
    >
      {/* Dramatic crimson spotlight gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_46%,rgba(240,78,55,0.24)_0%,rgba(160,34,24,0.1)_44%,rgba(13,11,14,0)_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#F04E37]/16 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 canvas-grid-subtle opacity-40"
      />

      {/* Minimal Top Bar (exact match to frames 00:04–00:06) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="relative z-30 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 flex items-start justify-between gap-4"
      >
        <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] leading-relaxed text-[#B8ACA7]">
          <div className="text-[#F7F2EF] font-semibold">
            Full Stack &amp; AI Engineer
          </div>
          <div className="text-[#7F726E]">B.Tech CS &amp; Data Science</div>
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F7F2EF] hover:text-[#F04E37] transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse-coral" />
          <span>Open to Internships</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#F04E37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>

      {/* Centerpiece Stage: Giant PORTFOLIO wordmark + Seamless Cutout Portrait + Left Intro + Right Stats */}
      <div className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-end pt-4 lg:pt-0">
        {/* Giant Backdrop PORTFOLIO Wordmark (Stroke -> Sweep Fill animation from frames 00:00–00:02) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[26%] sm:top-[30%] lg:top-[50%] lg:-translate-y-[58%] flex items-center justify-center overflow-hidden px-2"
        >
          <div className="relative leading-[0.82] font-display uppercase tracking-[-0.015em] text-[clamp(4.4rem,20.2vw,19.8rem)] whitespace-nowrap">
            {/* Layer 1: Outlined crimson stroke */}
            <motion.span
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="block text-stroke-coral"
            >
              PORTFOLIO
            </motion.span>

            {/* Layer 2: Solid coral fill sweeping left -> right */}
            <motion.span
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{
                duration: 1.05,
                delay: 0.38,
                ease: [0.65, 0, 0.35, 1],
              }}
              className="block absolute inset-0 text-[#F04E37] drop-shadow-[0_14px_50px_rgba(240,78,55,0.3)]"
            >
              PORTFOLIO
            </motion.span>
          </div>
        </div>

        {/* Seamless Desktop Center Cutout Portrait — anchored to bottom directly across PORTFOLIO */}
        <motion.div
          initial={{ opacity: 0, y: 42, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 z-10 items-end justify-center w-[460px] xl:w-[530px] 2xl:w-[570px]"
        >
          {/* Warm crimson studio backlight behind silhouette */}
          <div
            aria-hidden="true"
            className="absolute bottom-[16%] left-1/2 -translate-x-1/2 w-[82%] h-[62%] rounded-full bg-[radial-gradient(circle,rgba(240,78,55,0.28)_0%,rgba(240,78,55,0.06)_50%,transparent_75%)] blur-2xl"
          />

          <div
            className="relative w-full aspect-[960/1116]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
            }}
          >
            <Image
              src={siteConfig.heroImage}
              alt={`${siteConfig.name} — Full Stack Developer & AI Engineer`}
              fill
              priority
              sizes="(min-width: 1536px) 570px, (min-width: 1280px) 530px, 460px"
              className="object-contain object-bottom drop-shadow-[0_18px_42px_rgba(0,0,0,0.85)]"
            />
          </div>
        </motion.div>

        {/* Foreground Grid: Mobile Portrait + Left Identity + Right Stats */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-4 pb-10 sm:pb-12 lg:pb-14">
          {/* Mobile / Tablet Cutout Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden flex justify-center items-end pt-2"
          >
            <div
              className="relative w-[260px] sm:w-[320px] aspect-[960/1116]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
              }}
            >
              <Image
                src={siteConfig.heroImage}
                alt={`${siteConfig.name} — Full Stack Developer & AI Engineer`}
                fill
                priority
                sizes="(max-width: 640px) 260px, 320px"
                className="object-contain object-bottom drop-shadow-[0_16px_32px_rgba(0,0,0,0.8)]"
              />
            </div>
          </motion.div>

          {/* Left Identity Block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col items-start text-left"
          >
            <span className="font-script text-2xl sm:text-3xl text-[#F7F2EF] leading-none mb-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Hello, I&apos;m
            </span>
            <h1 className="font-display uppercase text-[clamp(3.2rem,5.4vw,5.25rem)] leading-[0.88] text-[#F7F2EF] drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)]">
              SAHIL
              <br />
              NAYAK
            </h1>

            <p className="mt-3 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FF6A52] drop-shadow">
              Full Stack &amp; AI Engineer
            </p>

            <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-[#D8CCC7]/92 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              I build award-winning web platforms, AI-powered systems, and tools
              that solve real-world problems.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F04E37] hover:bg-[#FF5F45] text-[#F7F2EF] text-xs font-semibold tracking-wide transition-all shadow-[0_6px_24px_rgba(240,78,55,0.4)] hover:-translate-y-0.5"
              >
                Explore Work
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161117]/88 hover:bg-[#221A24] text-[#F7F2EF] border border-white/[0.14] hover:border-[#F04E37]/50 text-xs font-medium backdrop-blur-md transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#F04E37]" />
                Resume
              </button>
            </div>
          </motion.div>

          {/* Center Spacer keeping the transparent cutout completely unobstructed */}
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

          {/* Right Stats Column (exact match to frames 00:05–00:06) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline lg:justify-end gap-2.5 lg:text-right border-l lg:border-l-0 lg:border-r border-[#F04E37]/40 pl-3 lg:pl-0 lg:pr-3.5"
              >
                <span className="font-display text-3xl sm:text-4xl text-[#F04E37] leading-none drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.label.includes("CGPA") ? 1 : 0}
                  />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] text-[#D8CCC7] lowercase tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom fade tying suit edge seamlessly into obsidian floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20 bg-gradient-to-t from-[#0D0B0E] via-[#0D0B0E]/60 to-transparent"
      />

      {/* Minimal Bottom Bar */}
      <div className="relative z-30 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#7F726E]">
        <span>Bhubaneswar, Odisha</span>
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 hover:text-[#F04E37] transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3 h-3 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
