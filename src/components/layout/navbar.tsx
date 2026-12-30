"use client";

import React, { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/data/site-config";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";

interface NavbarProps {
  onToggleCommandPalette: () => void;
}

export default function Navbar({ onToggleCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 140;
      setScrolled(isScrolled);
      if (!isScrolled) {
        setMobileMenuOpen(false);
      }

      const sectionIds = ["home", "about", "work", "skills", "journey", "contact"];
      const triggerY = window.innerHeight * 0.38;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Centered Floating Pill Navbar (matches video frames 00:07–00:38) */}
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{
          y: scrolled ? 0 : -90,
          opacity: scrolled ? 1 : 0,
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)] ${
          scrolled ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav
          aria-label="Primary"
          className="flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-full bg-[#161117]/88 backdrop-blur-xl border border-white/[0.12] shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
        >
          {/* Red Circular Monogram Badge */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home");
            }}
            aria-label={`${siteConfig.name} Home`}
            className="w-8 h-8 rounded-full bg-[#F04E37] text-[#F7F2EF] flex items-center justify-center font-display text-sm tracking-wide shrink-0 hover:bg-[#FF5F45] transition-colors shadow-[0_0_16px_rgba(240,78,55,0.45)]"
          >
            SN
          </a>

          {/* Desktop Links */}
          <div className="hidden sm:flex items-center gap-0.5 px-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${isActive
                      ? "text-[#F7F2EF]"
                      : "text-[#B8ACA7] hover:text-[#F7F2EF]"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.14]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Search / Command Palette Trigger */}
          <button
            type="button"
            onClick={onToggleCommandPalette}
            aria-label="Open quick search"
            title="Quick search (Ctrl+K)"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#B8ACA7] hover:text-[#F7F2EF] hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="sm:hidden w-8 h-8 rounded-full flex items-center justify-center text-[#F7F2EF] bg-white/[0.06] hover:bg-white/[0.12] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 inset-x-4 z-50 sm:hidden rounded-2xl bg-[#161117]/95 backdrop-blur-xl border border-white/[0.12] shadow-2xl p-3 flex flex-col gap-1"
          >
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                      ? "bg-[#F04E37]/15 text-[#F04E37] border border-[#F04E37]/30"
                      : "text-[#B8ACA7] hover:text-[#F7F2EF] hover:bg-white/[0.05]"
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
