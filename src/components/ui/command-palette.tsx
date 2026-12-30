"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  FolderOpen,
  Send,
  FileDown,
  Phone,
  Linkedin,
  Github,
  User,
  Wrench,
  Clock,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { projects } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle?: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onToggle,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (onToggle) onToggle();
        else onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onToggle]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  const commands = [
    {
      id: "about",
      title: "About & Approach",
      subtitle: "Background, education & focus",
      icon: <User className="w-4 h-4 text-[#A855F7]" />,
      action: () => scrollTo("about"),
    },
    {
      id: "work",
      title: "View Things I've Built",
      subtitle: "OSP, Smart Attendance, Tourism Tech",
      icon: <FolderOpen className="w-4 h-4 text-[#F04E37]" />,
      action: () => scrollTo("work"),
    },
    {
      id: "skills",
      title: "The Toolkit (Skills)",
      subtitle: "Frontend, Backend, AI/ML & DevOps",
      icon: <Wrench className="w-4 h-4 text-[#EAB308]" />,
      action: () => scrollTo("skills"),
    },
    {
      id: "journey",
      title: "My Journey Timeline",
      subtitle: "From NIELIT diploma to BPUT 1st place",
      icon: <Clock className="w-4 h-4 text-[#06B6D4]" />,
      action: () => scrollTo("journey"),
    },
    {
      id: "resume",
      title: "Download Resume PDF",
      subtitle: "Get Sahil Nayak's latest CV",
      icon: <FileDown className="w-4 h-4 text-[#22C55E]" />,
      action: () => {
        const link = document.createElement("a");
        link.href = siteConfig.resumePath;
        link.download = "Sahil_Nayak_Resume.pdf";
        link.click();
        onClose();
      },
    },
    {
      id: "contact",
      title: "Let's Build Something Smart",
      subtitle: "Send a message or copy email",
      icon: <Send className="w-4 h-4 text-[#F04E37]" />,
      action: () => scrollTo("contact"),
    },
    {
      id: "whatsapp",
      title: "Chat on WhatsApp",
      subtitle: siteConfig.phone,
      icon: <Phone className="w-4 h-4 text-[#22C55E]" />,
      action: () => {
        window.open(siteConfig.whatsapp, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "linkedin",
      title: "LinkedIn Profile",
      subtitle: "linkedin.com/in/sahil-nayak-dev",
      icon: <Linkedin className="w-4 h-4 text-[#3B82F6]" />,
      action: () => {
        window.open(siteConfig.linkedinClean, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "github",
      title: "GitHub Repositories",
      subtitle: siteConfig.githubUsername,
      icon: <Github className="w-4 h-4 text-[#F7F2EF]" />,
      action: () => {
        window.open(siteConfig.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const q = query.trim().toLowerCase();
  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(q) ||
      cmd.subtitle.toLowerCase().includes(q)
  );
  const matchedProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q))
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-[#0D0B0E]/82 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            ref={containerRef}
            className="w-full max-w-xl bg-[#141015] border border-white/10 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.7)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-[#F04E37]" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Jump to section, project, or action..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent border-none text-[#F7F2EF] text-sm outline-none placeholder:text-[#7F726E]"
              />
              <span className="text-[10px] text-[#7F726E] border border-white/10 px-1.5 py-0.5 rounded font-mono">
                ESC
              </span>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2 flex flex-col gap-1">
              {filteredCommands.length > 0 && (
                <div>
                  <span className="text-[10px] text-[#7F726E] font-mono px-3 py-1.5 block uppercase tracking-[0.18em]">
                    Quick Actions
                  </span>
                  {filteredCommands.map((cmd) => (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.05] text-[#B8ACA7] transition-colors cursor-pointer group"
                    >
                      <div className="p-2 rounded-lg bg-[#0D0B0E] border border-white/[0.08] group-hover:border-[#F04E37]/40 transition-colors">
                        {cmd.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#F7F2EF] group-hover:text-[#F04E37] transition-colors">
                          {cmd.title}
                        </div>
                        <div className="text-xs text-[#7F726E] truncate">
                          {cmd.subtitle}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {matchedProjects.length > 0 && (
                <div className="mt-1">
                  <span className="text-[10px] text-[#7F726E] font-mono px-3 py-1.5 block uppercase tracking-[0.18em]">
                    Projects
                  </span>
                  {matchedProjects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => scrollTo("work")}
                      className="w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#F7F2EF] group-hover:text-[#F04E37] transition-colors">
                          {project.title}
                        </div>
                        <div className="text-xs text-[#7F726E] truncate">
                          {project.techStack.join(" · ")}
                        </div>
                      </div>
                      <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F04E37]/15 text-[#F04E37] border border-[#F04E37]/30">
                        {project.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {filteredCommands.length === 0 && matchedProjects.length === 0 && (
                <div className="py-8 text-center text-xs text-[#7F726E] font-mono">
                  No matching commands or projects.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
