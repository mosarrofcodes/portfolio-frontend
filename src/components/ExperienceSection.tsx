"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Experience } from "@/types/portfolio";

export function ExperienceSection() {
  const [items, setItems] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch<{ experience: Experience[] }>("/api/experience")
      .then((data) => {
        if (active) setItems(data.experience);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="experience" className="scroll-mt-28">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-5xl">
          <span className="block text-slate-100">EXPERIENCE &amp;</span>
          <span className="block text-[#2b3240]">EDUCATION</span>
        </h2>
        <span className="font-mono text-xs text-slate-500">
          GET /api/experience
        </span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-2xl border border-[#1b1f27] bg-[#0e1116]"
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="group grid grid-cols-[1fr_auto] items-start gap-4 rounded-2xl border border-[#1b1f27] bg-[#0e1116]/75 p-5 transition hover:border-[#2d3442] hover:bg-[#12161e]"
            >
              <div>
                <h3 className="text-lg font-extrabold tracking-tight text-slate-100">
                  {item.org}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-emerald-400">
                  {item.role}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
                <p className="mt-3 font-mono text-xs text-slate-500">
                  {item.dateRange}
                </p>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-emerald-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-emerald-500/10">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
