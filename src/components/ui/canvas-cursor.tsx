"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* Shared crisp Figma-style pointer arrow */
function PointerArrow({ color, size = 16 }: { color: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
    >
      <path
        d="M2.5 1.8L15.2 7.2L9.4 9.3L7.2 15.2L2.5 1.8Z"
        fill={color}
        stroke="#0D0B0E"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface BuilderCursorProps {
  name: string;
  color: string;
  action?: string;
  className?: string;
  delay?: number;
  startOffset?: { x: number; y: number };
  midOffset?: { x: number; y: number };
  endOffset?: { x: number; y: number };
}

/**
 * Multi-waypoint collaborative builder cursor that flies in,
 * pauses over the element showing its status pill (e.g. "blocking out", "filling in"),
 * and smoothly glides aside after placement.
 */
export function BuilderCursor({
  name,
  color,
  action = "building",
  className = "",
  delay = 0.1,
  startOffset = { x: -64, y: 42 },
  midOffset = { x: 18, y: -10 },
  endOffset = { x: 46, y: 14 },
}: BuilderCursorProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, x: startOffset.x, y: startOffset.y, scale: 0.84 }}
      whileInView={{
        opacity: [0, 1, 1, 1, 0],
        x: [startOffset.x, 0, midOffset.x, endOffset.x, endOffset.x + 18],
        y: [startOffset.y, 0, midOffset.y, endOffset.y, endOffset.y + 8],
        scale: [0.84, 1, 1.02, 0.96, 0.88],
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 2.9,
        delay,
        times: [0, 0.22, 0.56, 0.82, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`pointer-events-none select-none z-40 hidden sm:flex items-start gap-0.5 ${className}`}
    >
      <PointerArrow color={color} size={16} />
      <div className="flex items-center gap-1 mt-3 -ml-0.5">
        <span
          className="px-1.5 py-0.5 rounded-[4px] text-[9px] font-mono font-bold tracking-wide text-[#0D0B0E] shadow-lg leading-none whitespace-nowrap"
          style={{ backgroundColor: color }}
        >
          {name}
        </span>
        {action && (
          <span className="px-1.5 py-0.5 rounded-[4px] bg-[#0D0B0E]/85 border border-white/15 text-[8.5px] font-mono text-[#E6DDD9] leading-none whitespace-nowrap backdrop-blur-sm">
            {action}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export interface AmbientCursorProps {
  name: string;
  color: string;
  className?: string;
  driftX?: number;
  driftY?: number;
  duration?: number;
  delay?: number;
}

/**
 * Gently roaming live teammate cursor that stays present on the canvas
 * after section assembly completes (matches video frames 00:09–00:11, 00:16, 00:29).
 */
export function AmbientCursor({
  name,
  color,
  className = "",
  driftX = 28,
  driftY = 18,
  duration = 9,
  delay = 1.6,
}: AmbientCursorProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.9 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, delay }}
      className={`pointer-events-none select-none z-30 hidden lg:block ${className}`}
    >
      <motion.div
        animate={{
          x: [0, driftX, driftX * 0.35, -driftX * 0.55, 0],
          y: [0, -driftY * 0.65, driftY, driftY * 0.25, 0],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        className="flex items-start gap-0.5"
      >
        <PointerArrow color={color} size={14} />
        <span
          className="mt-2.5 -ml-0.5 px-1.5 py-0.5 rounded-[4px] text-[8.5px] font-mono font-bold tracking-wide text-[#0D0B0E] shadow-[0_4px_14px_rgba(0,0,0,0.65)] leading-none whitespace-nowrap"
          style={{ backgroundColor: color }}
        >
          {name}
        </span>
      </motion.div>
    </motion.div>
  );
}

interface WireframeBoxProps {
  children: React.ReactNode;
  color?: string;
  label?: string;
  dims?: string;
  builderName?: string;
  builderAction?: string;
  delay?: number;
  className?: string;
}

/**
 * 3-phase Figma Blueprint -> Live Content -> Crisp UI animation (matches frames 00:07–00:09 & 00:12–00:13).
 * 1. Translucent wireframe placeholder with blue/colored border, corner resize handles, label tag, and pixel dimension pill.
 * 2. Real content reveals inside while a tiny colored builder cursor glides across saying "filling in" / "laying out".
 * 3. Wireframe overlay dissolves away cleanly leaving crisp interactive UI.
 */
export function WireframeBox({
  children,
  color = "#3B82F6",
  label,
  dims,
  builderName,
  builderAction = "filling in",
  delay = 0,
  className = "",
}: WireframeBoxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Real UI content: starts dimmed during blueprint phase, then smoothly fills in */}
      <motion.div
        initial={{ opacity: 0.06, scale: 0.985 }}
        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0.06, scale: 0.985 }}
        transition={{
          duration: 0.65,
          delay: delay + 0.52,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full"
      >
        {children}
      </motion.div>

      {/* Translucent grey-rose blueprint placeholder fill (dissolves as real content arrives) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={
          inView
            ? { opacity: [0, 0.95, 0.85, 0] }
            : { opacity: 0 }
        }
        transition={{
          duration: 1.55,
          delay,
          times: [0, 0.16, 0.52, 1],
          ease: "easeOut",
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 bg-[#3B2E32]/42 backdrop-blur-[1px]"
      />

      {/* Crisp Blueprint Border + Corner Handles + Label + Bottom Dimension Pill */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={
          inView
            ? { opacity: [0, 1, 1, 0], scale: [0.97, 1, 1, 1] }
            : { opacity: 0, scale: 0.97 }
        }
        transition={{
          duration: 1.85,
          delay,
          times: [0, 0.14, 0.72, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute -inset-[1px] rounded-[inherit] z-30"
        style={{ border: `1px solid ${color}` }}
      >
        {/* 4 Corner Resize Squares */}
        <span
          className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />

        {/* Top-left layer label pill */}
        {label && (
          <div
            className="hidden sm:flex absolute -top-5 left-0 items-center text-[9px] font-mono font-bold leading-none px-1.5 py-0.5 rounded-[3px] text-[#F7F2EF] shadow-md"
            style={{ backgroundColor: color }}
          >
            {label}
          </div>
        )}

        {/* Bottom-center pixel dimension pill (signature video detail!) */}
        {dims && (
          <div
            className="hidden sm:flex absolute -bottom-5 left-1/2 -translate-x-1/2 items-center text-[8.5px] font-mono font-semibold leading-none px-1.5 py-0.5 rounded-[3px] text-[#F7F2EF] shadow-md whitespace-nowrap"
            style={{ backgroundColor: color }}
          >
            {dims}
          </div>
        )}
      </motion.div>

      {/* Optional sweeping builder cursor right across this box */}
      {builderName && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, left: "8%", top: "24%" }}
          animate={
            inView
              ? {
                  opacity: [0, 1, 1, 0],
                  left: ["6%", "34%", "74%", "92%"],
                  top: ["20%", "54%", "36%", "62%"],
                }
              : { opacity: 0 }
          }
          transition={{
            duration: 1.9,
            delay: delay + 0.12,
            times: [0, 0.25, 0.72, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none select-none absolute z-40 hidden sm:flex items-start gap-0.5"
        >
          <PointerArrow color={color} size={15} />
          <div className="flex items-center gap-1 mt-2.5 -ml-0.5">
            <span
              className="px-1.5 py-0.5 rounded-[3px] text-[8.5px] font-mono font-bold text-[#0D0B0E] leading-none whitespace-nowrap shadow-md"
              style={{ backgroundColor: color }}
            >
              {builderName}
            </span>
            <span className="px-1.5 py-0.5 rounded-[3px] bg-[#0D0B0E]/90 border border-white/15 text-[8px] font-mono text-[#E6DDD9] leading-none whitespace-nowrap">
              {builderAction}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

interface TypedHeadlineProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
  color?: string;
  builderName?: string;
  delay?: number;
  dims?: string;
}

/**
 * Signature display headline wipe/typewriter reveal with live bounding box,
 * blinking coral caret, and a collaborating cursor tagged "typing" / "adding content".
 */
export function TypedHeadline({
  children,
  className = "",
  label = "Heading",
  color = "#3B82F6",
  builderName = "Display",
  delay = 0.08,
  dims,
}: TypedHeadlineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <div ref={ref} className="relative inline-block max-w-full">
      {/* Temporary blueprint frame around the headline */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
        transition={{
          duration: 1.85,
          delay,
          times: [0, 0.1, 0.78, 1],
          ease: "easeOut",
        }}
        className="pointer-events-none absolute -inset-x-2 -inset-y-1 z-20 hidden sm:block"
        style={{ border: `1px solid ${color}` }}
      >
        <span
          className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-[#F7F2EF] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -top-5 left-0 px-1.5 py-0.5 rounded-[3px] text-[8.5px] font-mono font-bold text-[#F7F2EF] leading-none"
          style={{ backgroundColor: color }}
        >
          {label}
        </span>
        {dims && (
          <span
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-[3px] text-[8.5px] font-mono font-semibold text-[#F7F2EF] leading-none whitespace-nowrap"
            style={{ backgroundColor: color }}
          >
            {dims}
          </span>
        )}
      </motion.div>

      {/* Left-to-right clipped headline typing reveal */}
      <motion.h2
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={
          inView
            ? { clipPath: "inset(0 0% 0 0)" }
            : { clipPath: "inset(0 100% 0 0)" }
        }
        transition={{
          duration: 0.95,
          delay: delay + 0.14,
          ease: [0.32, 0.72, 0, 1],
        }}
        className={className}
      >
        {children}
      </motion.h2>

      {/* Riding glowing caret + collaborator cursor pill */}
      <motion.div
        aria-hidden="true"
        initial={{ left: "0%", opacity: 0 }}
        animate={
          inView
            ? {
                left: ["0%", "100%", "100%"],
                opacity: [0, 1, 1, 0],
              }
            : { left: "0%", opacity: 0 }
        }
        transition={{
          duration: 1.75,
          delay: delay + 0.14,
          times: [0, 0.56, 0.85, 1],
          ease: [0.32, 0.72, 0, 1],
        }}
        className="pointer-events-none select-none absolute top-0 bottom-0 z-30 hidden sm:flex flex-col justify-between"
      >
        <div className="w-[2.5px] h-full bg-[#F04E37] shadow-[0_0_16px_rgba(240,78,55,0.9)]" />
        <div className="absolute -bottom-6 left-1 flex items-start gap-0.5">
          <PointerArrow color="#EAB308" size={14} />
          <span className="mt-2.5 -ml-0.5 px-1.5 py-0.5 rounded-[3px] bg-[#EAB308] text-[#0D0B0E] text-[8.5px] font-mono font-bold leading-none whitespace-nowrap shadow-md">
            {builderName}
          </span>
          <span className="mt-2.5 px-1.5 py-0.5 rounded-[3px] bg-[#0D0B0E]/90 border border-white/15 text-[8px] font-mono text-[#E6DDD9] leading-none whitespace-nowrap">
            typing
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function SectionEyebrow({
  number,
  label,
  className = "",
}: {
  number: string;
  label: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8ACA7] ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#F04E37] animate-pulse-coral" />
      <span className="text-[#F04E37] font-semibold">{number}</span>
      <span className="text-[#7F726E]">/</span>
      <span>{label}</span>
    </motion.div>
  );
}

const CURSOR_PALETTE = [
  "#F04E37",
  "#FF7B54",
  "#A855F7",
  "#3B82F6",
  "#22C55E",
  "#EAB308",
  "#EC4899",
  "#06B6D4",
  "#F97316",
  "#14B8A6",
];

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
  phase: number;
}

export function CursorConstellation({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0.25, y: 0 });
  const targetOffset = useRef({ x: 0, y: 0 });
  const angleRef = useRef(0);

  // Deterministic Fibonacci sphere points so SSR & client match cleanly
  const points = useMemo<SpherePoint[]>(() => {
    const count = 48;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const arr: SpherePoint[] = [];
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      arr.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
        size: 13 + (i % 3) * 3,
        phase: (i * 0.41) % (Math.PI * 2),
      });
    }
    return arr;
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    const tick = () => {
      angleRef.current += 0.0045;
      setRot({
        x: 0.22 + targetOffset.current.y * 0.35,
        y: angleRef.current + targetOffset.current.x * 0.45,
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetOffset.current = { x: nx, y: ny };
  };

  const handleMouseLeave = () => {
    targetOffset.current = { x: 0, y: 0 };
  };

  const cosY = Math.cos(rot.y);
  const sinY = Math.sin(rot.y);
  const cosX = Math.cos(rot.x);
  const sinX = Math.sin(rot.x);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
    >
      <div className="relative w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(240,78,55,0.18)_0%,rgba(168,85,247,0.06)_45%,transparent_72%)] blur-xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-8 rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-16 rounded-full border border-dashed border-[#F04E37]/20"
        />

        {points.map((pt, i) => {
          const x1 = pt.x * cosY - pt.z * sinY;
          const z1 = pt.x * sinY + pt.z * cosY;
          const y2 = pt.y * cosX - z1 * sinX;
          const z2 = pt.y * sinX + z1 * cosX;

          const perspective = 2.4 / (2.4 - z2 * 0.72);
          const screenX = (x1 * 124 * perspective).toFixed(2);
          const screenY = (y2 * 124 * perspective).toFixed(2);
          const opacity = Number(
            Math.max(0.22, Math.min(1, 0.35 + (z2 + 1) * 0.36)).toFixed(3)
          );
          const scale = Math.max(0.62, Math.min(1.18, perspective * 0.88)).toFixed(3);
          const angleDeg = (
            (Math.atan2(y2 * 124 * perspective, x1 * 124 * perspective) * 180) /
              Math.PI +
            135
          ).toFixed(1);

          return (
            <div
              key={i}
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 will-change-transform"
              style={{
                transform: `translate(${screenX}px, ${screenY}px) translate(-50%, -50%) scale(${scale}) rotate(${angleDeg}deg)`,
                opacity,
                zIndex: Math.round((z2 + 2) * 10),
              }}
            >
              <svg
                width={pt.size}
                height={pt.size}
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M2.5 1.8L15.2 7.2L9.4 9.3L7.2 15.2L2.5 1.8Z"
                  fill={pt.color}
                  stroke="#0D0B0E"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          );
        })}
      </div>

      <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#7F726E]">
        The whole team is already here
      </span>
    </div>
  );
}
