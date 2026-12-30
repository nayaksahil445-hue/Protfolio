"use client";

import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { AmbientCursor, BuilderCursor } from "@/components/ui/canvas-cursor";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden pt-14 pb-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[900px] h-[280px] rounded-full bg-[#F04E37]/12 blur-[120px]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Footer"
          color="#EAB308"
          action="finishing"
          delay={0.14}
          startOffset={{ x: -40, y: 12 }}
          className="absolute left-[46%] top-2"
        />
        <AmbientCursor
          name="Shipped"
          color="#22C55E"
          driftX={26}
          driftY={-10}
          duration={10}
          delay={1.8}
          className="absolute right-[18%] top-[28%]"
        />

        {/* Giant Outlined Display Wordmark sweeping left -> right */}
        <div className="select-none text-center py-4 overflow-hidden">
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
            whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.25, ease: [0.32, 0.72, 0, 1] }}
            className="font-display uppercase text-stroke-footer leading-[0.86] tracking-[0.015em] text-[clamp(3.3rem,14.2vw,14rem)] whitespace-nowrap"
          >
            {siteConfig.name}
          </motion.div>
        </div>

        {/* Minimal Footer Bottom Bar */}
        <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#7F726E]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span className="text-[#B8ACA7]">© {new Date().getFullYear()} {siteConfig.name}</span>
            <span>·</span>
            <span>Bhubaneswar, Odisha, India</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={siteConfig.linkedinClean}
              target="_blank"
              rel="me noopener noreferrer"
              className="hover:text-[#F04E37] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F04E37] transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-[#F04E37] transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#B8ACA7] hover:text-[#F04E37] transition-colors cursor-pointer"
            >
              Top
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
