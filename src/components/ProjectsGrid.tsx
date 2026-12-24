import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { projects, type ProjectCategory } from "../data/profile";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "DevSecOps & Security",
  "Cloud & DevOps",
  "Social Impact",
  "AI & Research",
];

export function ProjectsGrid() {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const visible = selected === "All" ? projects : projects.filter((p) => p.category === selected);

  return (
    <section id="projects" className="border-b border-[var(--color-border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--color-emerald-soft)]">
              <Layers className="h-3.5 w-3.5" /> Verified Systems
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[var(--color-fg)] sm:text-4xl">
              Flagship Engineering Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">
              Every project below links directly to its public GitHub repository with reproducible architecture, automated tests, and honest scope boundaries.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected === cat}
                onClick={() => setSelected(cat)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  selected === cat
                    ? "bg-[var(--color-emerald)] font-semibold text-white"
                    : "border border-[var(--color-border-strong)] bg-[var(--color-panel)] text-[var(--color-muted)] hover:text-[var(--color-fg)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <article key={project.id} id={project.id} className="glow-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[color-mix(in_srgb,var(--color-emerald)_14%,transparent)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--color-emerald-soft)]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-subtle)]">{project.year}</span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[var(--color-fg)]">{project.name}</h3>
                <p className="mt-0.5 text-xs font-medium text-[var(--color-cyan)]">{project.subtitle}</p>
                <p className="mt-3 text-sm text-[var(--color-muted)]">{project.summary}</p>

                <div className="mt-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-panel-2)] p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-subtle)]">
                    Verified Evidence · {project.highlight}
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--color-muted)]">
                    {project.proofPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-emerald)]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--color-emerald-soft)] hover:underline"
                >
                  Source <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
