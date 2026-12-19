import { ArrowUpRight, Code2, Database } from "lucide-react";

export function SpecialtyCards() {
  return (
    <section aria-label="Core engineering focus" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <a
        href="#projects"
        className="group relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-[#0b261e] to-[#091713] p-6 text-emerald-50 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
      >
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
          <Database className="h-5 w-5" />
        </div>

        <div className="mt-6 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold uppercase leading-tight tracking-tight">
              Full-Stack SaaS &amp; APIs
            </h2>
            <p className="mt-1.5 text-xs font-medium text-emerald-200/75">
              Next.js · TypeScript · Express · WebSockets · SQL
            </p>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </a>

      <a
        href="#stack"
        className="group relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-2xl border border-[#2b3342] bg-gradient-to-br from-[#161b24] to-[#0f131a] p-6 text-slate-100 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
      >
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-200">
          <Code2 className="h-5 w-5" />
        </div>

        <div className="mt-6 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold uppercase leading-tight tracking-tight">
              Android, Desktop &amp; Cloud
            </h2>
            <p className="mt-1.5 text-xs font-medium text-slate-400">
              Kotlin · Jetpack Compose · Electron · AWS S3
            </p>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </a>
    </section>
  );
}
