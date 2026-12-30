"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import SkillsSection from "@/components/sections/skills";
import CertificationsSection from "@/components/sections/certifications";
import EducationSection from "@/components/sections/education";
import ContactSection from "@/components/sections/contact";
import CustomCursor from "@/components/ui/custom-cursor";
import ScrollProgressBar from "@/components/ui/scroll-progress";
import BackToTop from "@/components/ui/back-to-top";
import CommandPalette from "@/components/ui/command-palette";
import ResumeModal from "@/components/ui/resume-modal";

export default function Home() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <ScrollProgressBar />

      <Navbar onToggleCommandPalette={() => setCommandPaletteOpen(true)} />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onToggle={() => setCommandPaletteOpen((v) => !v)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <main className="flex-1 relative z-10">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection onOpenResume={() => setResumeOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
        <EducationSection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
