"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon } from "@/components/Icons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2937]/90 bg-[#0B1120]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          id="nav-brand"
          className="group flex items-center gap-3 focus-visible:rounded-md"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-sm font-semibold tracking-tight text-white transition-colors group-hover:border-[#334155]">
            S
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#F5B942]"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-white">
              {SITE_CONFIG.name}
            </span>
            <span className="mt-0.5 font-mono text-[11px] text-slate-400">
              Full-Stack · AI Engineer
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                id={`nav-link-${link.href.slice(1)}`}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#111827] text-white"
                    : "text-slate-300 hover:bg-[#111827]/70 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            id="nav-github"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-300 transition-colors hover:border-[#334155] hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-download-cv"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3.5 text-sm font-medium text-white transition-colors hover:border-[#334155] hover:bg-[#172236]"
          >
            <span>Download CV</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F5B942]" />
          </a>
        </div>

        <button
          type="button"
          id="nav-mobile-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-200 transition-colors hover:border-[#334155] hover:text-white md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#1F2937] bg-[#0B1120]/95 backdrop-blur-lg md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-[#111827] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-[#1F2937] pt-3">
              <a
                href={SITE_CONFIG.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-200 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
