import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#1F2937] bg-[#080D18]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold tracking-tight text-white">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {SITE_CONFIG.location} · Built with Next.js, TypeScript &amp;
            Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Footer navigation" className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 border-l border-[#1F2937] pl-5">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition-colors hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition-colors hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#1F2937]/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>&copy; 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Open to Remote International Roles
          </p>
        </div>
      </div>
    </footer>
  );
}
