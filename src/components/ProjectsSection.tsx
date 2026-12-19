"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="scroll-mt-12">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#f4f6f9]">
          Selected Projects
        </h2>
        <span className="font-mono text-xs text-[#646e80]">
          {PROJECTS.length} Featured Systems
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            onClick={() => setSelected(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(project);
              }
            }}
            className="group relative flex flex-col gap-2.5 rounded-[18px] border border-white/[0.075] bg-[#0e1117] px-5 py-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-[#131720] cursor-pointer"
          >
            {/* Subtle specular top highlight on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition group-hover:opacity-100"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#f4f6f9] transition group-hover:text-emerald-300">
                  {project.title}
                </h3>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  {project.tag}
                </span>
              </div>

              <div
                className="flex items-center gap-3.5 text-xs font-semibold text-[#a0a8b8]"
                onClick={(e) => e.stopPropagation()}
              >
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 transition hover:text-emerald-300"
                  >
                    {project.liveLabel || "Live"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 transition hover:text-emerald-300"
                  >
                    {project.repoLabel || "Code"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {!project.liveUrl && !project.repoUrl && (
                  <span className="font-mono text-[11px] font-medium text-[#646e80]">
                    Team · Private
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#a0a8b8]">
              {project.summary}
            </p>

            <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.07] bg-[#151a24] px-2.5 py-0.5 font-mono text-[11.5px] text-[#7c879b]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[11px] text-[#646e80] opacity-0 transition group-hover:opacity-100">
                Architecture →
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Optional Architecture Modal on click */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} architecture`}
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0e1117] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                  {selected.year} · {selected.impact}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-[#f4f6f9]">
                  {selected.title}
                </h3>
                <p className="text-sm text-[#a0a8b8]">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="rounded-lg border border-white/10 p-1.5 text-[#a0a8b8] hover:text-[#f4f6f9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#c6cdd9]">
              {selected.description}
            </p>

            <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-3.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-300">
                <Layers className="h-3.5 w-3.5" />
                SYSTEM ARCHITECTURE
              </div>
              <p className="font-mono text-xs leading-relaxed text-[#e2e7f0]">
                {selected.architecture}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#151a24] px-2.5 py-0.5 font-mono text-xs text-[#a0a8b8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#f4f6f9] hover:border-emerald-400/50"
                  >
                    {selected.repoLabel || "Code"}
                  </a>
                )}
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#f4f6f9] px-3.5 py-2 text-xs font-bold text-[#08090c] hover:bg-white"
                  >
                    {selected.liveLabel || "Live"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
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
