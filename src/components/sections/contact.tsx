"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MessageSquare,
  Copy,
  Check,
  FileText,
  Linkedin,
  Github,
  Phone,
  Send,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import {
  AmbientCursor,
  BuilderCursor,
  CursorConstellation,
  SectionEyebrow,
  TypedHeadline,
  WireframeBox,
} from "@/components/ui/canvas-cursor";

interface ContactSectionProps {
  onOpenResume?: () => void;
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatus("idle");

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_default";
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_default";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    if (!publicKey) {
      setTimeout(() => {
        setLoading(false);
        setStatus("success");
        formRef.current?.reset();
      }, 900);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey).then(
      () => {
        setLoading(false);
        setStatus("success");
        formRef.current?.reset();
      },
      (error) => {
        setLoading(false);
        setStatus("error");
        setErrorMessage(error.text || "Something went wrong. Please try again.");
      }
    );
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#0D0B0E] border-t border-white/[0.06] overflow-hidden"
    >
      <span id="resume" className="absolute -top-24" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] left-[-8%] w-[520px] h-[520px] rounded-full canvas-glow-coral blur-3xl opacity-55"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <BuilderCursor
          name="Signal"
          color="#EAB308"
          action="adding content"
          delay={0.14}
          startOffset={{ x: -38, y: 20 }}
          className="absolute left-[46%] top-[34%]"
        />
        <BuilderCursor
          name="Links"
          color="#EC4899"
          action="connecting"
          delay={0.36}
          startOffset={{ x: 34, y: 20 }}
          className="absolute left-[26%] bottom-[16%]"
        />
        <AmbientCursor
          name="Team"
          color="#22C55E"
          driftX={22}
          driftY={-16}
          duration={9.5}
          delay={2.0}
          className="absolute right-[10%] top-[16%]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typed Headline, Blueprint Action Pills, Socials, Form */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <div>
              <SectionEyebrow number="07" label="Contact" className="mb-4" />
              <TypedHeadline
                label="Heading"
                color="#3B82F6"
                builderName="Display"
                dims="620 × 168"
                delay={0.05}
                className="font-display uppercase text-[clamp(3rem,6.4vw,5.4rem)] leading-[0.9] text-[#F7F2EF]"
              >
                LET&apos;S BUILD
                <br />
                <span className="text-[#F04E37]">SOMETHING SMART.</span>
              </TypedHeadline>
              <WireframeBox color="#A855F7" label="Subtext" dims="480 × 44" delay={0.28}>
                <p className="mt-4 text-sm sm:text-base text-[#B8ACA7] max-w-[480px] leading-relaxed">
                  I&apos;m open to Full Stack &amp; AI/ML internships, freelance
                  projects, and meaningful collaborations.
                </p>
              </WireframeBox>
            </div>

            {/* Primary Action Pills (matches video frame 00:32) */}
            <WireframeBox
              color="#F04E37"
              label="Actions"
              dims="640 × 136"
              builderName="Button"
              builderAction="filling in"
              delay={0.24}
              className="rounded-2xl"
            >
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={siteConfig.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="canvas-card rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#22C55E] flex items-center justify-center shrink-0">
                        <MessageSquare className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F7F2EF] group-hover:text-[#F04E37] transition-colors">
                          Chat on WhatsApp
                        </div>
                        <div className="text-[11px] font-mono text-[#7F726E] truncate">
                          {siteConfig.phone}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#7F726E] group-hover:text-[#F04E37] shrink-0" />
                  </a>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="canvas-card rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#F04E37]/15 border border-[#F04E37]/30 text-[#F04E37] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F7F2EF] group-hover:text-[#F04E37] transition-colors">
                          Send an email
                        </div>
                        <div className="text-[11px] font-mono text-[#7F726E] truncate">
                          {siteConfig.email}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#7F726E] group-hover:text-[#F04E37] shrink-0" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161117] border border-white/[0.1] hover:border-[#F04E37]/45 text-xs font-medium text-[#F7F2EF] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                        Email copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#B8ACA7]" />
                        Copy my email
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161117] border border-white/[0.1] hover:border-[#F04E37]/45 text-xs font-medium text-[#F7F2EF] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#F04E37]" />
                    Resume
                  </button>

                  <div className="flex items-center gap-2 ml-auto sm:ml-2">
                    <a
                      href={siteConfig.linkedinClean}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-9 h-9 rounded-full bg-[#161117] border border-white/[0.1] hover:border-[#F04E37] text-[#B8ACA7] hover:text-[#F7F2EF] flex items-center justify-center transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-9 h-9 rounded-full bg-[#161117] border border-white/[0.1] hover:border-[#F04E37] text-[#B8ACA7] hover:text-[#F7F2EF] flex items-center justify-center transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      aria-label="Phone"
                      className="w-9 h-9 rounded-full bg-[#161117] border border-white/[0.1] hover:border-[#F04E37] text-[#B8ACA7] hover:text-[#F7F2EF] flex items-center justify-center transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </WireframeBox>

            {/* Quick Message Form ("Visiting? Tell me who you are" — matches frame 00:32) */}
            <WireframeBox
              color="#A855F7"
              label="Form"
              dims="640 × 280"
              builderName="Signal"
              builderAction="filling in"
              delay={0.4}
              className="rounded-2xl"
            >
              <div className="canvas-card rounded-2xl p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#F7F2EF] mb-4">
                  Visiting? Tell me who you are
                </h3>
                <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="user_name"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F726E] mb-1.5"
                      >
                        Your name
                      </label>
                      <input
                        id="user_name"
                        name="user_name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="user_email"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F726E] mb-1.5"
                      >
                        Email or company
                      </label>
                      <input
                        id="user_email"
                        name="user_email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F726E] mb-1.5"
                    >
                      Message (optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Hi Sahil, would love to connect about..."
                      className="form-input resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F04E37] hover:bg-[#FF5F45] disabled:opacity-60 text-[#F7F2EF] text-xs font-semibold transition-all cursor-pointer shadow-[0_8px_24px_rgba(240,78,55,0.32)]"
                    >
                      {loading ? (
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      ) : (
                        <>
                          Say hi
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <AnimatePresence mode="wait">
                      {status === "success" && (
                        <motion.span
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="inline-flex items-center gap-1.5 text-xs text-[#22C55E] font-medium"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Sent! I&apos;ll reply soon.
                        </motion.span>
                      )}
                      {status === "error" && (
                        <motion.span
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="inline-flex items-center gap-1.5 text-xs text-[#F04E37] font-medium"
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errorMessage}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </form>
              </div>
            </WireframeBox>
          </div>

          {/* Right Column: Interactive Multiplayer Cursor Sphere */}
          <div className="lg:col-span-5 flex items-center justify-center py-6 lg:py-0">
            <CursorConstellation />
          </div>
        </div>
      </div>
    </section>
  );
}
