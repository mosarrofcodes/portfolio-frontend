const CORE_STACK = [
  { name: "Next.js & React", role: "App Router, RSC, i18n & Tailwind", badge: "NX", style: "bg-zinc-900 text-white" },
  { name: "TypeScript", role: "Full-Stack Type Safety & Zod", badge: "TS", style: "bg-blue-600 text-white" },
  { name: "Node & Express.js", role: "REST APIs, WebSockets & JWT", badge: "EX", style: "bg-zinc-800 text-zinc-100" },
  { name: "PostgreSQL & MySQL", role: "Relational SQL & Prisma ORM", badge: "SQL", style: "bg-sky-800 text-white" },
  { name: "Kotlin & Android", role: "Jetpack Compose, Camera2 & OpenGL", badge: "KT", style: "bg-violet-600 text-white" },
  { name: "AWS S3 & Cloud", role: "Cloud Storage, Cloudflare & Electron", badge: "AWS", style: "bg-amber-400 text-zinc-950" },
] as const;

export function TechStackSection() {
  return (
    <section id="stack" className="scroll-mt-28">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-5xl">
          <span className="block text-slate-100">CORE</span>
          <span className="block text-[#2b3240]">TECH STACK</span>
        </h2>
        <span className="font-mono text-xs text-slate-500">
          Languages &amp; Tools
        </span>
      </div>

      {/* Sawad-inspired 2-column tool grid (no fake % bars) */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {CORE_STACK.map((tool) => (
          <div
            key={tool.name}
            className="flex items-center gap-3.5 rounded-2xl border border-[#1b1f27] bg-[#0e1116] p-4 transition hover:-translate-y-0.5 hover:border-[#2d3442] hover:bg-[#12161e]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#1f2530] bg-[#141922]">
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[11px] font-extrabold ${tool.style}`}
              >
                {tool.badge}
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">{tool.name}</h3>
              <p className="text-xs text-slate-400">{tool.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
