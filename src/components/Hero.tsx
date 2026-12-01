import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROOF_METRICS, SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8 lg:pt-28 lg:pb-28"
    >
      <div className="max-w-3xl">
        {/* Availability & Location Strip */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2937] bg-[#111827] px-3.5 py-1.5 text-xs font-medium text-slate-200">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#F5B942]"
            />
            <span>{SITE_CONFIG.availabilityBadge}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>
              {SITE_CONFIG.location} · {SITE_CONFIG.availabilityNote}
            </span>
          </span>
        </div>

        {/* Name Eyebrow */}
        <p className="mt-8 font-mono text-sm font-medium tracking-wide text-[#3B82F6]">
          {SITE_CONFIG.name}
        </p>

        {/* Primary Display Headline */}
        <h1
          id="hero-heading"
          className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
        >
          {SITE_CONFIG.headline}
        </h1>

        {/* Value Proposition */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed">
          {SITE_CONFIG.subheadline}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#projects"
            id="hero-cta-projects"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-950/50 transition-all hover:bg-[#2563EB] active:translate-y-px"
          >
            <span>View Live Projects</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-cta-cv"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#334155] hover:bg-[#172236] active:translate-y-px"
          >
            <span>Download CV</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#F5B942]"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Direct Social & Contact Icon Links */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-social-github"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#334155] hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-social-linkedin"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#334155] hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            id="hero-social-email"
            aria-label={`Email ${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#334155] hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>
          <a
            href={SITE_CONFIG.phoneHref}
            id="hero-social-phone"
            aria-label={`Call ${SITE_CONFIG.phone}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827]/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#334155] hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-[#F5B942]" aria-hidden="true" />
            <span>{SITE_CONFIG.phone}</span>
          </a>
        </div>
      </div>

      {/* Architectural Engineering Proof Strip */}
      <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#1F2937] pt-8 sm:mt-16 md:grid-cols-4">
        {PROOF_METRICS.map((metric) => (
          <div key={metric.label} className="space-y-1">
            <p className="font-mono text-lg font-semibold tracking-tight text-white sm:text-xl">
              {metric.value}
            </p>
            <p className="text-xs leading-snug text-slate-400 sm:text-sm">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
