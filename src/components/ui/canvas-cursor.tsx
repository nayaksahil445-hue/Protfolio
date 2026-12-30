"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

export interface BuilderCursorProps {
  name: string;
  color: string;
  action?: string;
  className?: string;
  delay?: number;
  startOffset?: { x: number; y: number };
  endOffset?: { x: number; y: number };
  persist?: boolean;
}

export function BuilderCursor({
  name,
  color,
  action,
  className = "",
  delay = 0.15,
  startOffset = { x: -48, y: 28 },
  endOffset = { x: 0, y: 0 },
  persist = false,
}: BuilderCursorProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, x: startOffset.x, y: startOffset.y, scale: 0.85 }}
      whileInView={{
        opacity: persist ? [0, 1, 1] : [0, 1, 1, 0],
        x: [startOffset.x, endOffset.x, endOffset.x + 6, endOffset.x],
        y: [startOffset.y, endOffset.y, endOffset.y - 4, endOffset.y],
        scale: [0.85, 1, 1, persist ? 1 : 0.92],
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: persist ? 1.15 : 2.6,
        delay,
        times: persist ? [0, 0.55, 1] : [0, 0.25, 0.78, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`pointer-events-none select-none z-30 hidden md:flex items-start gap-0.5 ${className}`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 18 18"
        fill="none"
        className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
      >
        <path
          d="M2.5 1.8L15.2 7.2L9.4 9.3L7.2 15.2L2.5 1.8Z"
          fill={color}
          stroke="#0D0B0E"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex items-center gap-1.5 mt-3 -ml-0.5">
        <span
          className="px-1.5 py-0.5 rounded-[4px] text-[9px] font-mono font-bold tracking-wide text-[#0D0B0E] shadow-lg leading-none whitespace-nowrap"
          style={{ backgroundColor: color }}
        >
          {name}
        </span>
        {action && (
          <span className="text-[9px] font-mono text-[#B8ACA7]/85 whitespace-nowrap drop-shadow">
            {action}
          </span>
        )}
      </div>
    </motion.div>
  );
}

interface WireframeBoxProps {
  children: React.ReactNode;
  color?: string;
  label?: string;
  dims?: string;
  delay?: number;
  className?: string;
}

export function WireframeBox({
  children,
  color = "#F04E37",
  label,
  dims,
  delay = 0,
  className = "",
}: WireframeBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {/* Temporary Figma-style bounding frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.9 }}
        whileInView={{ opacity: [0.95, 0.85, 0] }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, delay: delay + 0.15, times: [0, 0.55, 1] }}
        className="pointer-events-none absolute -inset-[1px] rounded-[inherit] z-20 hidden md:block"
        style={{ border: `1px solid ${color}` }}
      >
        <span
          className="absolute -top-1 -left-1 w-2 h-2 bg-[#0D0B0E] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -top-1 -right-1 w-2 h-2 bg-[#0D0B0E] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#0D0B0E] border"
          style={{ borderColor: color }}
        />
        <span
          className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#0D0B0E] border"
          style={{ borderColor: color }}
        />
        {(label || dims) && (
          <div
            className="absolute -top-5 left-0 flex items-center gap-1.5 text-[9px] font-mono leading-none px-1.5 py-0.5 rounded-[3px] text-[#0D0B0E] font-bold"
            style={{ backgroundColor: color }}
          >
            {label && <span>{label}</span>}
            {dims && <span className="opacity-75 font-medium">{dims}</span>}
          </div>
        )}
      </motion.div>
      {children}
    </motion.div>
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
      viewport={{ once: true, amount: 0.3 }}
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
      {/* Subtle circular halo behind the sphere */}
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

        {/* Projected cursor nodes */}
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
