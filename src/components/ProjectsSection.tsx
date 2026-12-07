"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Project } from "@/types/portfolio";

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        // Calls Express -> Prisma -> Neon PostgreSQL
        const data = await apiFetch<{ projects: Project[] }>("/api/projects");
        if (active) setProjects(data.projects);
      } catch {
        if (active) setError("Could not load projects. Make sure backend is running on :5000.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProjects();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-5xl">
          <span className="block text-slate-100">SELECTED</span>
          <span className="block text-[#2b3240]">PROJECTS</span>
        </h2>
        <span className="font-mono text-xs text-slate-500">
          GET /api/projects · PostgreSQL
        </span>
      </div>

      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-32 animate-pulse rounded-2xl border border-[#1b1f27] bg-[#0e1116]"
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-5 text-sm text-rose-300">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="flex flex-col gap-3.5">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 rounded-2xl border border-[#1b1f27] bg-[#0e1116]/75 p-5 text-left transition hover:-translate-y-0.5 hover:border-[#2d3442] hover:bg-[#12161e] cursor-pointer"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-xl font-extrabold tracking-tight text-slate-100 group-hover:text-emerald-400 transition">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-slate-500">
                    — {project.subtitle}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-400">
                    {project.impact}
                  </span>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#1f2530] bg-[#151922] px-2.5 py-0.5 font-mono text-xs text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-emerald-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-emerald-500/10">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Clickable Architecture Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#2b3342] bg-[#0f131a] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  Architecture · {selected.impact}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-100">
                  {selected.title}
                </h3>
                <p className="text-sm text-slate-400">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="rounded-lg border border-[#2b3342] p-1.5 text-slate-400 hover:text-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selected.description}
            </p>

            <div className="mt-4 rounded-xl border border-emerald-500/25 bg-[#0b1713] p-3.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400">
                <Layers className="h-3.5 w-3.5" />
                SYSTEM FLOW
              </div>
              <p className="font-mono text-xs leading-relaxed text-slate-200">
                {selected.architecture}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#232936] bg-[#151922] px-2.5 py-0.5 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-[#2d3442] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-emerald-500/60"
                  >
                    GitHub
                  </a>
                )}
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-emerald-950 hover:bg-emerald-400"
                  >
                    Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
