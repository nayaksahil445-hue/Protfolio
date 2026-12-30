"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D0B0E] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 canvas-glow-coral opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 canvas-grid-subtle opacity-40"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 flex flex-col items-center max-w-md gap-4"
      >
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8ACA7]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F04E37] animate-pulse-coral" />
          Error · Missing Route
        </span>

        <h1 className="font-display text-[clamp(6rem,18vw,10rem)] leading-[0.85] text-[#F04E37] drop-shadow-[0_12px_40px_rgba(240,78,55,0.3)]">
          404
        </h1>

        <h2 className="font-display uppercase text-2xl sm:text-3xl text-[#F7F2EF] tracking-wide">
          Page Not Found
        </h2>

        <p className="text-sm text-[#B8ACA7] leading-relaxed mb-4">
          The page you are looking for moved or does not exist. Let&apos;s get
          you back to the portfolio.
        </p>

        <Link
          href="/"
          aria-label="Navigate back to homepage"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F04E37] hover:bg-[#FF5F45] text-[#F7F2EF] text-xs font-semibold transition-all shadow-[0_8px_24px_rgba(240,78,55,0.35)]"
        >
          <Home className="w-3.5 h-3.5" />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
