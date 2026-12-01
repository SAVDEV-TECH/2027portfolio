import { Code2, Cpu, Database, Rocket } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_ICONS = {
  "languages-frameworks": Code2,
  "backend-databases": Database,
  "ai-workflows": Cpu,
  "tools-deployment": Rocket,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-[#1F2937]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#3B82F6] uppercase">
            02 / Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
          >
            Technical Skills
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            A pragmatic stack centered on type-safe full-stack engineering,
            relational databases, and disciplined AI-accelerated shipping.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ??
              Code2;
            const isGold = category.accent === "gold";

            return (
              <div
                key={category.id}
                id={`skill-category-${category.id}`}
                className="card-surface rounded-xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2937] bg-[#0B1120] ${
                        isGold ? "text-[#F5B942]" : "text-[#3B82F6]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-white">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-[#1F2937] bg-[#0B1120] px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#334155] hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
