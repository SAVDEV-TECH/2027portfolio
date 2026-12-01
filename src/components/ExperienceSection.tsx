import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-t border-[#1F2937]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#3B82F6] uppercase">
            03 / Career Timeline
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
          >
            Experience
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Hands-on engineering delivery across product teams, independent
            client engagements, and departmental technical leadership.
          </p>
        </div>

        <ol className="relative mt-12 space-y-8 border-l border-[#1F2937] pl-6 sm:pl-9">
          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              id={`experience-${item.id}`}
              className="relative"
            >
              {/* Timeline milestone dot */}
              <span
                aria-hidden="true"
                className={`absolute top-6 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#0B1120] sm:-left-[43px] ${
                  item.current ? "bg-[#F5B942]" : "bg-[#3B82F6]"
                }`}
              />

              <article className="card-surface rounded-xl p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                        {item.role}
                      </h3>
                      {item.current && (
                        <span className="rounded-full border border-[#F5B942]/30 bg-[#F5B942]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F5B942]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#60A5FA]">
                      {item.organization}
                    </p>
                  </div>

                  <span className="shrink-0 font-mono text-xs text-slate-400 sm:pt-1">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#1F2937] pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
