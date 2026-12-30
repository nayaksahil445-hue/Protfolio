"use client";

import { Award, ShieldCheck, FileDown } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import {
  AmbientCursor,
  BuilderCursor,
  SectionEyebrow,
  TypedHeadline,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

const certificationsData = [
  {
    title: "Full-Stack Web Development Certification",
    issuer: "Apna College",
    date: "2024",
    badge: "Certificate of Completion",
    accent: "#F04E37",
    builder: "Theme",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "SQL"],
  },
  {
    title: "Data Structures & Algorithms in Java",
    issuer: "Apna College",
    date: "2024",
    badge: "Certificate of Excellence",
    accent: "#A855F7",
    builder: "Copy",
    skills: ["Java", "DSA", "Problem Solving"],
  },
  {
    title: "Front-End Development Certification",
    issuer: "Meta · Coursera",
    date: "2024",
    badge: "Verified Credential",
    accent: "#3B82F6",
    builder: "Media",
    skills: ["HTML5", "CSS3", "JavaScript", "UI"],
  },
  {
    title: "OpenCV Python for Computer Vision",
    issuer: "Self-Paced / Online",
    date: "2024",
    badge: "Project Verified",
    accent: "#22C55E",
    builder: "Verified",
    skills: ["OpenCV", "Python", "Vision"],
  },
  {
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    date: "2023",
    badge: "Verified Credential",
    accent: "#EAB308",
    builder: "Cards",
    skills: ["HTML5", "CSS3", "Responsive UI"],
  },
];

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-[-10%] w-[460px] h-[460px] rounded-full canvas-glow-coral blur-3xl opacity-50"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Verified"
          color="#22C55E"
          action="verifying"
          delay={0.14}
          startOffset={{ x: -34, y: 20 }}
          className="absolute right-[14%] top-[18%]"
        />
        <AmbientCursor
          name="Motion"
          color="#EAB308"
          driftX={22}
          driftY={16}
          duration={10.5}
          delay={2.0}
          className="absolute right-[8%] bottom-[12%]"
        />
        <AmbientCursor
          name="Display"
          color="#A855F7"
          driftX={-18}
          driftY={14}
          duration={12}
          delay={2.3}
          className="absolute left-[22%] bottom-[6%]"
        />

        {/* Header (matches video frame 00:26) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <SectionEyebrow number="05" label="Certifications" className="mb-4" />
            <TypedHeadline
              label="Heading"
              color="#3B82F6"
              builderName="Display"
              dims="520 × 168"
              delay={0.05}
              className="font-display uppercase text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.9] text-[#F7F2EF]"
            >
              MY
              <br />
              <span className="text-[#F04E37]">CERTIFICATIONS.</span>
            </TypedHeadline>
          </div>

          <WireframeBox color="#22C55E" label="CTA" dims="220 × 38" delay={0.3}>
            <a
              href={siteConfig.resumePath}
              download="Sahil_Nayak_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161117] border border-white/[0.12] hover:border-[#F04E37]/50 text-xs font-medium text-[#F7F2EF] transition-colors self-start lg:self-auto"
            >
              <FileDown className="w-3.5 h-3.5 text-[#F04E37]" />
              Download Verified Resume
            </a>
          </WireframeBox>
        </div>

        {/* Certificate Row Blueprint Cards (matches video frame 00:26) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {certificationsData.map((cert, idx) => (
            <WireframeBox
              key={cert.title}
              color={cert.accent}
              label={`Cert 0${idx + 1}`}
              dims="240 × 270"
              builderName={idx === 0 || idx === 2 || idx === 4 ? cert.builder : undefined}
              builderAction="filling in"
              delay={0.14 + idx * 0.11}
              className="rounded-2xl h-full"
            >
              <article className="canvas-card h-full rounded-2xl overflow-hidden flex flex-col justify-between group">
                <div className="relative h-24 p-4 border-b border-white/[0.06] bg-[linear-gradient(135deg,rgba(255,255,255,0.03),rgba(13,11,14,0.9))] flex flex-col justify-between overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -right-6 -top-6 w-20 h-20 rounded-full blur-2xl opacity-35"
                    style={{ backgroundColor: cert.accent }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#B8ACA7]">
                      <Award className="w-3 h-3" style={{ color: cert.accent }} />
                      {cert.date}
                    </span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                  </div>
                  <div className="relative font-display uppercase text-sm tracking-wide text-[#F7F2EF]/90 truncate">
                    {cert.badge}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#F7F2EF] leading-snug group-hover:text-[#F04E37] transition-colors">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] text-[#B8ACA7]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono text-[9px] text-[#B8ACA7]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </WireframeBox>
          ))}
        </div>
      </div>
    </section>
  );
}
