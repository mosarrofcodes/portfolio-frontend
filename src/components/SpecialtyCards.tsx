import { ArrowUpRight, Code2, Database } from "lucide-react";

export function SpecialtyCards() {
  return (
    <section aria-label="Core engineering focus" className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
      <a
        href="#projects"
        className="group relative flex min-h-[156px] flex-col justify-between overflow-hidden rounded-[20px] border border-emerald-400/20 bg-gradient-to-br from-[#0e1918] via-[#0e1117] to-[#0e1117] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400/40"
      >
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
          <Database className="h-4 w-4" />
        </div>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-bold tracking-tight text-[#f4f6f9]">
              Full-Stack SaaS &amp; APIs
            </h2>
            <p className="mt-1 font-mono text-xs text-[#a0a8b8]">
              Next.js · Express · WebSockets · SQL
            </p>
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#a0a8b8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-400/40 group-hover:text-emerald-300">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </a>

      <a
        href="#stack"
        className="group relative flex min-h-[156px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.075] bg-[#0e1117] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-[#131720]"
      >
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#151a24] text-[#c6cdd9]">
          <Code2 className="h-4 w-4" />
        </div>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-bold tracking-tight text-[#f4f6f9]">
              Android, Desktop &amp; Cloud
            </h2>
            <p className="mt-1 font-mono text-xs text-[#a0a8b8]">
              Kotlin · OpenGL ES · Electron · AWS S3
            </p>
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#a0a8b8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white/25 group-hover:text-[#f4f6f9]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </a>
    </section>
  );
}
