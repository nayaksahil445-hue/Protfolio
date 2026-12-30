"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, Printer, X } from "lucide-react";
import { siteConfig } from "@/data/site-config";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = siteConfig.resumePath;
    link.download = "Sahil_Nayak_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] bg-[#0D0B0E]/88 backdrop-blur-lg flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88vh] bg-[#141015] border border-white/[0.12] rounded-2xl p-5 sm:p-8 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08] mb-5">
              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-[#F7F2EF]">
                <FileText className="w-4 h-4 text-[#F04E37]" />
                <span>Sahil_Nayak_Resume.pdf</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F04E37] hover:bg-[#FF5F45] text-[#F7F2EF] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  title="Print Resume"
                  aria-label="Print Resume"
                  className="p-2 rounded-full border border-white/[0.1] text-[#B8ACA7] hover:text-[#F7F2EF] hover:border-[#F04E37] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Resume Preview"
                  className="p-2 rounded-full border border-white/[0.1] text-[#B8ACA7] hover:text-[#F7F2EF] hover:border-[#F04E37] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Document Body */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-6 text-xs sm:text-[13px] text-[#D8CCC7]">
              <div className="text-center pb-4 border-b border-white/[0.08]">
                <h2 className="font-display text-3xl tracking-wide text-[#F7F2EF]">
                  SAHIL NAYAK
                </h2>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F04E37] mt-1">
                  Full Stack Developer &amp; AI Engineer
                </p>
                <p className="text-[11px] text-[#B8ACA7] font-mono mt-2">
                  Bhubaneswar, Odisha · {siteConfig.phone} · {siteConfig.email} ·{" "}
                  <a
                    href={siteConfig.linkedinClean}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F04E37] hover:underline"
                  >
                    LinkedIn
                  </a>{" "}
                  ·{" "}
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F04E37] hover:underline"
                  >
                    GitHub
                  </a>
                </p>
              </div>

              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F04E37] mb-1.5">
                  Professional Summary
                </h3>
                <p className="leading-relaxed text-[#B8ACA7]">
                  Results-driven Full Stack Developer and Computer Science &amp;
                  Data Science undergraduate with a strong foundation in
                  front-end, backend, and database development. Delivered
                  award-winning software including Odisha Service Point (OSP)
                  and an AI-powered Face Recognition Attendance System.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F04E37] mb-2">
                    Education
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="font-semibold text-[#F7F2EF]">
                        B.Tech — CS &amp; Data Science
                      </div>
                      <div className="text-xs text-[#B8ACA7]">
                        Bhubaneswar Engineering College (BPUT) · 2023–2027
                      </div>
                      <div className="font-mono text-[11px] text-[#22C55E]">
                        CGPA: 8.00 / 10.0
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-[#F7F2EF]">
                        Advanced Diploma in IT (ADIT)
                      </div>
                      <div className="text-xs text-[#B8ACA7]">
                        NIELIT · 2022–2023
                      </div>
                      <div className="font-mono text-[11px] text-[#22C55E]">
                        Score: 81.67%
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F04E37] mb-2">
                    Internships
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="font-semibold text-[#F7F2EF]">
                        AI &amp; Machine Learning Intern (2025)
                      </div>
                      <div className="text-xs text-[#B8ACA7]">
                        CTTC Bhubaneswar (Govt. of India)
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-[#F7F2EF]">
                        Advanced C Programming Intern (2024)
                      </div>
                      <div className="text-xs text-[#B8ACA7]">
                        Lakshya Institute of Technology, Bhubaneswar
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F04E37] mb-2">
                  Achievements
                </h3>
                <ul className="space-y-1.5 text-[#B8ACA7] list-disc pl-4">
                  <li>
                    <strong className="text-[#F7F2EF]">
                      1st Place — BPUT Project Exhibition 2025:
                    </strong>{" "}
                    Odisha Service Point (OSP) platform.
                  </li>
                  <li>
                    <strong className="text-[#F7F2EF]">
                      Winner — TechSpire 1.0 Hackathon:
                    </strong>{" "}
                    NIT Bhubaneswar (Team Alpha Coders, Tourism Tech theme).
                  </li>
                  <li>
                    <strong className="text-[#F7F2EF]">
                      2nd Place — College Coding Competition (2024).
                    </strong>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F04E37] mb-2">
                  Live Projects
                </h3>
                <div className="space-y-2.5 text-[#B8ACA7]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-[#F7F2EF]">
                      Odisha Service Point (OSP) — HTML, CSS, JS, MySQL
                    </strong>
                    <a
                      href="https://osp24.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[#F04E37] hover:underline"
                    >
                      osp24.vercel.app ↗
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-[#F7F2EF]">
                      Smart Attendance System — Python, OpenCV, SQLite/MySQL
                    </strong>
                    <a
                      href="https://face-recognisation-two.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[#F04E37] hover:underline"
                    >
                      face-recognisation-two.vercel.app ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
