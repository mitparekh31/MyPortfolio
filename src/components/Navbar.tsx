"use client";

import { useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[20000] px-4 md:px-6 py-6 md:py-8 pointer-events-none">
      <div className="container max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        <a href="#home" className="group flex items-center gap-2 md:gap-4">
          <span className="text-xl font-semibold tracking-tight text-white">
            {PROFILE.brand}
            <span className="text-primary italic">.</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-1 glass-morphism p-1 rounded-lg border-white/10 bg-slate-950/70">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-md text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              {link.label}
            </a>
          ))}
          <div className="w-px h-6 bg-white/10 mx-2" />
          <div className="flex items-center gap-1 pr-2">
            <a
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Profile"
              aria-label="GitHub Profile"
              className="p-2 text-slate-400 hover:text-primary transition-colors"
              href={PROFILE.github}
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              title="View Resume"
              aria-label="View Resume"
              className="p-2 text-slate-400 hover:text-primary transition-colors"
              href={PROFILE.resumeUrl}
            >
              <FileText className="w-5 h-5" />
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          className="lg:hidden p-3 glass-morphism rounded-lg border-white/10 text-slate-200"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mt-3 container max-w-6xl mx-auto glass-morphism rounded-xl p-4 border-white/10 bg-slate-950/90 pointer-events-auto">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-3 mt-2 border-t border-white/10 px-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-primary"
              >
                <GitHubIcon className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-white"
              >
                <FileText className="w-4 h-4" /> Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
