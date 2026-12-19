const STACK_GROUPS = [
  {
    label: "Web & Desktop",
    items: "Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Electron",
  },
  {
    label: "Backend & Data",
    items: "Node.js, Express.js, REST APIs, WebSockets, PostgreSQL, MySQL, Prisma",
  },
  {
    label: "Android & Mobile",
    items: "Kotlin, Jetpack Compose, Flutter, Unity (C#), Camera2, OpenGL ES",
  },
  {
    label: "Cloud & Testing",
    items: "AWS S3, Cloudflare, Vercel, Jest, Playwright, Git & Linux",
  },
] as const;

export function TechStackSection() {
  return (
    <section id="stack" className="scroll-mt-12">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#f4f6f9]">
          Core Stack
        </h2>
        <span className="font-mono text-xs text-[#646e80]">
          Languages &amp; Tools
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {STACK_GROUPS.map((group) => (
          <div
            key={group.label}
            className="rounded-2xl border border-white/[0.075] bg-[#0e1117] px-5 py-4 transition hover:border-white/[0.16] hover:bg-[#131720]"
          >
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-emerald-300">
              {group.label}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#a0a8b8]">
              {group.items}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
