import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-12">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#f4f6f9]">
          Experience &amp; Education
        </h2>
        <span className="font-mono text-xs text-[#646e80]">Timeline</span>
      </div>

      <div className="flex flex-col gap-3">
        {EXPERIENCE.map((item) => (
          <article
            key={item.id}
            className="group rounded-[18px] border border-white/[0.075] bg-[#0e1117] px-5 py-5 transition duration-200 hover:border-white/[0.16] hover:bg-[#131720]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              {item.orgUrl ? (
                <a
                  href={item.orgUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[17px] font-bold tracking-[-0.015em] text-[#f4f6f9] transition hover:text-emerald-300"
                >
                  {item.org}
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
                </a>
              ) : (
                <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#f4f6f9]">
                  {item.org}
                </h3>
              )}
              <span className="font-mono text-xs text-[#646e80]">
                {item.dateRange}
              </span>
            </div>

            <p className="mt-1 text-[13px] font-semibold text-emerald-300">
              {item.role}
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[#a0a8b8]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
