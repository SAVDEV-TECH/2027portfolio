"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = SITE_CONFIG.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-[#1F2937]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="card-surface overflow-hidden rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Primary Conversion Column */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#3B82F6] uppercase">
                04 / Get In Touch
              </p>
              <h2
                id="contact-heading"
                className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
              >
                Ready to build your next production web app.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Available for remote international full-stack engineering roles,
                contract product builds, and AI-enabled web development. Reach
                out directly and expect a prompt response.
              </p>

              <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400">
                <MapPin
                  className="h-4 w-4 text-[#F5B942]"
                  aria-hidden="true"
                />
                <span>
                  {SITE_CONFIG.location} · {SITE_CONFIG.availabilityNote}
                </span>
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  id="contact-email-btn"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] active:translate-y-px"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  id="contact-copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1F2937] bg-[#0B1120] px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-[#334155] hover:text-white active:translate-y-px"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#F5B942]"
                        aria-hidden="true"
                      />
                      <span className="text-[#F5B942]">
                        Email Copied!
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-4 w-4 text-slate-400"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs sm:text-sm">
                        {SITE_CONFIG.email}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Channels Column */}
            <div className="flex flex-col justify-between gap-3 border-t border-[#1F2937] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Direct Channels
              </p>

              <div className="space-y-2.5">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#0B1120]/80 px-4 py-3.5 transition-colors hover:border-[#334155]"
                >
                  <div className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 text-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="text-sm font-medium text-white">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="group flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#0B1120]/80 px-4 py-3.5 transition-colors hover:border-[#334155]"
                >
                  <div className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 text-[#F5B942]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="text-sm font-medium text-white">
                        {SITE_CONFIG.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-linkedin"
                  className="group flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#0B1120]/80 px-4 py-3.5 transition-colors hover:border-[#334155]"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-[#3B82F6]" />
                    <div>
                      <p className="text-xs text-slate-400">LinkedIn</p>
                      <p className="text-sm font-medium text-white">
                        Saviour Henry Samuel
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-github"
                  className="group flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#0B1120]/80 px-4 py-3.5 transition-colors hover:border-[#334155]"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 text-slate-200" />
                    <div>
                      <p className="text-xs text-slate-400">GitHub</p>
                      <p className="font-mono text-sm font-medium text-white">
                        @SAVDEV-TECH
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-cv"
                  className="group flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#0B1120]/80 px-4 py-3.5 transition-colors hover:border-[#334155]"
                >
                  <div className="flex items-center gap-3">
                    <FileText
                      className="h-4 w-4 text-[#F5B942]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-400">Resume / CV</p>
                      <p className="text-sm font-medium text-white">
                        Download Full CV
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
