"use client";

import { ReactNode, useEffect, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Command,
  Mail,
  MapPin,
} from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import { PROFILE } from "@/config/profile";

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.02C22 6.48 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const MORPH_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 28,
  mass: 0.85,
};

// Shared 3D Pop-Out Circular Portrait: custom dark aurora backdrop inside circle,
// head & shoulders cleanly popping above the top rim with identical aspect ratio for silky layoutId FLIP.
function PopOutAvatar({
  size,
  transition,
}: {
  size: "hero" | "dock";
  transition: typeof MORPH_SPRING | { duration: number };
}) {
  const isHero = size === "hero";
  const boxClass = isHero
    ? "w-[248px] h-[298px] sm:w-[264px] sm:h-[318px]"
    : "w-[122px] h-[147px]";
  const circleClass = isHero
    ? "w-[248px] h-[248px] sm:w-[264px] sm:h-[264px]"
    : "w-[122px] h-[122px]";

  return (
    <motion.div
      layoutId="profile-avatar"
      transition={transition}
      className={`relative shrink-0 select-none ${boxClass}`}
    >
      {/* Layer 1: Custom Obsidian-Emerald Studio Backdrop Circle */}
      <div
        className={`absolute inset-x-0 bottom-0 overflow-hidden rounded-full border border-emerald-400/35 bg-[radial-gradient(circle_at_30%_22%,rgba(52,211,153,0.34),rgba(19,43,48,0.92)_46%,rgba(12,18,28,0.98)_82%,#090d14_100%)] shadow-[0_24px_64px_rgba(0,0,0,0.68),inset_0_1px_22px_rgba(52,211,153,0.25)] ${circleClass}`}
      >
        {/* Subtle studio light halo + architectural grid inside the circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-indigo-500/25 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full bg-emerald-400/25 blur-2xl"
        />
      </div>

      {/* Layer 2: Bottom-clipped to exact circle arc, TOP open so head rises above the circle! */}
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden rounded-b-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PROFILE.avatarUrl}
          alt={PROFILE.name}
          className="h-[98%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
        />
      </div>

      {/* Layer 3: Delicate front bottom glass rim highlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 rounded-full border-b border-emerald-300/35 ${circleClass}`}
      />
    </motion.div>
  );
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [isDesktop, setIsDesktop] = useState(false);
  const [isDocked, setIsDocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      const desktop = mq.matches;
      setIsDesktop(desktop);
      if (!desktop) {
        setIsDocked(false);
      } else {
        setIsDocked(window.scrollY >= 170);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!isDesktop) return;
    if (!isDocked && latest >= 170) {
      setIsDocked(true);
    } else if (isDocked && latest <= 85) {
      setIsDocked(false);
    }
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const transition = prefersReduced ? { duration: 0 } : MORPH_SPRING;
  const showDocked = isDesktop && isDocked;

  return (
    <LayoutGroup>
      <div className="mx-auto max-w-[1120px] px-6">
        {/* ================= TOP HERO ZONE (Demo 1 Linear Obsidian · No Navbar) ================= */}
        <section
          id="home"
          className="relative py-12 lg:flex lg:min-h-[80vh] lg:items-center lg:py-16"
        >
          {!showDocked ? (
            <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-14">
              {/* HERO LEFT: Ultra-HD Pop-Out Circular Portrait */}
              <div className="flex flex-col items-center">
                <PopOutAvatar size="hero" transition={transition} />

                <motion.div
                  layoutId="profile-status"
                  transition={transition}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0e1117] px-3.5 py-1.5 text-xs font-medium text-[#a0a8b8]"
                >
                  <span className="status-pulse h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{PROFILE.status}</span>
                </motion.div>
              </div>

              {/* HERO RIGHT: Demo 1 Refined Typography, Bio, Actions & KPIs */}
              <div className="text-center lg:text-left">
                <motion.div layoutId="profile-identity" layout="position" transition={transition}>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-emerald-300">
                    {PROFILE.name} · {PROFILE.location}
                  </p>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-[#f4f6f9] sm:text-6xl lg:text-[66px]"
                >
                  Software{" "}
                  <span className="bg-gradient-to-b from-[#a0a8b8] to-[#6d788c] bg-clip-text text-transparent">
                    Engineer
                  </span>
                </motion.h1>

                <motion.p
                  layoutId="profile-bio"
                  layout="position"
                  transition={transition}
                  className="mx-auto mt-5 max-w-xl text-base leading-[1.72] text-[#a0a8b8] lg:mx-0"
                >
                  {PROFILE.bio}
                </motion.p>

                {/* Primary Actions */}
                <motion.div
                  layoutId="profile-actions"
                  layout="position"
                  transition={transition}
                  className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
                >
                  <a
                    href={PROFILE.resumeUrl}
                    className="inline-flex h-[42px] items-center gap-1.5 rounded-[11px] bg-[#f4f6f9] px-5 text-[13px] font-bold text-[#08090c] transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    Get in Touch
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[42px] items-center gap-2 rounded-[11px] border border-white/[0.08] bg-[#0e1117] px-4 text-[13px] font-medium text-[#f4f6f9] transition hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-[#131720]"
                  >
                    <GitHubIcon />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[42px] items-center gap-2 rounded-[11px] border border-white/[0.08] bg-[#0e1117] px-4 text-[13px] font-medium text-[#f4f6f9] transition hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-[#131720]"
                  >
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-[42px] items-center gap-2 rounded-[11px] border border-white/[0.08] bg-[#0e1117] px-4 text-[13px] font-medium text-[#f4f6f9] transition hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-[#131720] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-300" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Mail className="h-4 w-4" />
                        Copy Email
                      </>
                    )}
                  </button>
                </motion.div>

                {/* KPI Proof Strip */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="mt-9 grid max-w-lg grid-cols-3 gap-5 border-t border-white/[0.075] pt-6 text-left"
                >
                  {PROFILE.kpis.map((kpi) => (
                    <div key={kpi.label}>
                      <div className="text-2xl font-bold tracking-[-0.02em] text-[#f4f6f9]">
                        {kpi.value}
                      </div>
                      <div className="mt-0.5 text-xs text-[#646e80]">
                        {kpi.label}
                      </div>
                    </div>
                  ))}
                </motion.div>

                <div className="mt-7 hidden items-center gap-2 font-mono text-xs text-[#646e80] lg:inline-flex">
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce text-emerald-400" />
                  <span>Scroll to explore</span>
                </div>
              </div>
            </div>
          ) : (
            <div aria-hidden="true" className="h-full w-full" />
          )}
        </section>

        {/* ================= FIXED DOCKED LEFT CARD (Physically Morphed From Hero) ================= */}
        <AnimatePresence>
          {showDocked && (
            <div className="pointer-events-none fixed inset-x-0 top-8 z-30 hidden lg:block">
              <div className="mx-auto max-w-[1120px] px-6">
                <motion.aside
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="pointer-events-auto relative flex w-[310px] flex-col gap-4 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e1117]/95 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.65)] backdrop-blur-xl"
                >
                  {/* Specular top edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
                  />

                  {/* Shared Pop-Out Circular Photo + Status */}
                  <div className="flex flex-col items-center text-center">
                    <PopOutAvatar size="dock" transition={transition} />

                    <motion.div
                      layoutId="profile-status"
                      transition={transition}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300"
                    >
                      <span className="status-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{PROFILE.status}</span>
                    </motion.div>
                  </div>

                  {/* Shared Identity + Compact Bio */}
                  <div className="text-center">
                    <motion.div layoutId="profile-identity" layout="position" transition={transition}>
                      <h2 className="text-lg font-bold tracking-[-0.02em] text-[#f4f6f9]">
                        {PROFILE.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-emerald-300">
                        {PROFILE.role} · {PROFILE.company}
                      </p>
                    </motion.div>

                    <motion.p
                      layoutId="profile-bio"
                      layout="position"
                      transition={transition}
                      className="mt-2 text-xs leading-relaxed text-[#a0a8b8]"
                    >
                      {PROFILE.shortBio}
                    </motion.p>
                  </div>

                  {/* Clean Metadata */}
                  <div className="space-y-1.5 border-y border-white/[0.075] py-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#646e80]">Company</span>
                      <a
                        href={PROFILE.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#f4f6f9] hover:text-emerald-300"
                      >
                        {PROFILE.company}
                      </a>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#646e80]">Education</span>
                      <span className="font-mono font-semibold text-[#d2d8e2]">
                        {PROFILE.degree}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[#646e80]">
                        <MapPin className="h-3 w-3" /> Location
                      </span>
                      <span className="font-medium text-[#d2d8e2]">
                        {PROFILE.location}
                      </span>
                    </div>
                  </div>

                  {/* Shared Actions */}
                  <motion.div
                    layoutId="profile-actions"
                    layout="position"
                    transition={transition}
                    className="flex flex-col gap-2"
                  >
                    <div className="grid grid-cols-3 gap-2">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#151a24] text-xs font-medium text-[#f4f6f9] transition hover:border-white/20 hover:text-emerald-300"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#151a24] text-xs font-medium text-[#f4f6f9] transition hover:border-white/20 hover:text-emerald-300"
                      >
                        <LinkedInIcon className="h-3.5 w-3.5" />
                        In
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#151a24] text-xs font-medium text-[#f4f6f9] transition hover:border-white/20 hover:text-emerald-300 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-300" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Mail className="h-3.5 w-3.5" />
                            Mail
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#f4f6f9] text-xs font-bold text-[#08090c] transition hover:bg-white"
                    >
                      Get in Touch
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </motion.div>

                  {/* Subtle keyboard shortcut */}
                  <button
                    type="button"
                    onClick={() => setCmdOpen(true)}
                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0a0d12] px-3 py-2 font-mono text-[11px] text-[#646e80] transition hover:border-white/15 hover:text-[#a0a8b8] cursor-pointer"
                  >
                    <span>Quick Jump</span>
                    <span className="inline-flex items-center gap-0.5 text-[#a0a8b8]">
                      <Command className="h-3 w-3" />K
                    </span>
                  </button>
                </motion.aside>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* ================= LOWER CONTENT GRID ================= */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-14">
          <div aria-hidden="true" className="hidden lg:block" />
          <main className="flex flex-col gap-20">{children}</main>
        </div>
      </div>

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </LayoutGroup>
  );
}
