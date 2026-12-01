import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-[#1F2937]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#3B82F6] uppercase">
            01 / Featured Work
          </p>
          <h2
            id="projects-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
          >
            Shipped Projects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Production web applications live on the internet—covering wholesale
            commerce, retail POS automation, payment rails, and AI-assisted
            workflows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              id={`project-card-${project.id}`}
              className="card-surface card-surface-interactive group flex flex-col overflow-hidden rounded-xl"
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-label={`Open ${project.name} live preview`}
                className="block"
              >
                <ProjectPreview
                  id={project.id}
                  displayUrl={project.displayUrl}
                />
              </a>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className={`font-mono text-[11px] font-medium tracking-wider uppercase ${
                        project.accent === "gold"
                          ? "text-[#F5B942]"
                          : "text-[#3B82F6]"
                      }`}
                    >
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                      {project.name}
                    </h3>
                    <p className="text-sm font-medium text-slate-300">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#1F2937] bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#1F2937] pt-5">
                  <span className="truncate font-mono text-xs text-slate-500">
                    {project.displayUrl}
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`project-live-${project.id}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#3B82F6]/12 px-3.5 py-2 text-xs font-semibold text-[#60A5FA] transition-colors hover:bg-[#3B82F6] hover:text-white"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
