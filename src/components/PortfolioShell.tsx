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

export function PortfolioShell({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [isDesktop, setIsDesktop] = useState(false);
  const [isDocked, setIsDocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  // Enable dock morph only on desktop viewports (>= 1024px)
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

  // Hysteresis prevents jitter around the scroll threshold (170px down / 85px up)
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
      <div className="mx-auto max-w-[1140px] px-6">
        {/* ================= TOP HERO ZONE (Fixed Height -> Zero Scroll Jump) ================= */}
        <section
          id="home"
          className="relative py-14 lg:flex lg:min-h-[82vh] lg:items-center lg:py-16"
        >
          {!showDocked ? (
            <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
              {/* HERO LEFT: Real Formal Portrait Inside a Clean Circle */}
              <div className="flex flex-col items-center lg:items-center">
                <motion.div
                  layoutId="profile-avatar"
                  transition={transition}
                  className="relative h-56 w-56 rounded-full p-1.5 ring-1 ring-emerald-500/35 bg-gradient-to-b from-emerald-500/25 via-[#131820] to-[#0b0e13] shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:h-64 sm:w-64 lg:h-[268px] lg:w-[268px]"
                >
                  <div className="h-full w-full overflow-hidden rounded-full border border-white/10 bg-[#0d1015]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </div>
                </motion.div>

                <motion.div
                  layoutId="profile-status"
                  transition={transition}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#1f2530] bg-[#0d1015]/90 px-3.5 py-1.5 text-xs font-medium text-slate-200"
                >
                  <span className="status-pulse h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{PROFILE.status}</span>
                </motion.div>
              </div>

              {/* HERO RIGHT: Identity, Headline, Standard Bio, Actions & KPIs */}
              <div className="text-center lg:text-left">
                <motion.div layoutId="profile-identity" layout="position" transition={transition}>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
                    {PROFILE.name} · {PROFILE.location}
                  </p>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 text-5xl font-black uppercase leading-[0.94] tracking-[-0.045em] sm:text-6xl lg:text-7xl"
                >
                  <span className="block text-slate-100">SOFTWARE</span>
                  <span className="block text-[#2b3240]">ENGINEER</span>
                </motion.h1>

                <motion.p
                  layoutId="profile-bio"
                  layout="position"
                  transition={transition}
                  className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 lg:mx-0"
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
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-500 px-5 text-xs font-bold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-emerald-400"
                  >
                    Get in Touch
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#222936] bg-[#10141c] px-4 text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-400"
                  >
                    <GitHubIcon />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#222936] bg-[#10141c] px-4 text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-400"
                  >
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#222936] bg-[#10141c] px-4 text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-400 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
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
                  className="mt-9 grid grid-cols-3 gap-5 border-t border-[#1b1f27] pt-6 text-left"
                >
                  {PROFILE.kpis.map((kpi) => (
                    <div key={kpi.label}>
                      <div className="text-2xl font-extrabold tracking-tight text-slate-100 sm:text-3xl">
                        {kpi.value}
                      </div>
                      <div className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {kpi.label}
                      </div>
                    </div>
                  ))}
                </motion.div>

                {/* Subtle Scroll Cue */}
                <div className="mt-8 hidden items-center gap-2 font-mono text-xs text-slate-500 lg:inline-flex">
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce text-emerald-400" />
                  <span>Scroll to explore</span>
                </div>
              </div>
            </div>
          ) : (
            /* Empty space keeper while Hero elements are docked in the Fixed Left Card */
            <div aria-hidden="true" className="h-full w-full" />
          )}
        </section>

        {/* ================= FIXED DOCKED LEFT CARD (Desktop Only — Physically Morphed From Hero) ================= */}
        <AnimatePresence>
          {showDocked && (
            <div className="pointer-events-none fixed inset-x-0 top-8 z-30 hidden lg:block">
              <div className="mx-auto max-w-[1140px] px-6">
                <motion.aside
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="pointer-events-auto relative flex w-[320px] flex-col gap-4 overflow-hidden rounded-3xl border border-[#1f2530] bg-[#0d1015]/95 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.68)] backdrop-blur-xl"
                >
                  {/* Subtle top emerald specular line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/55 to-transparent"
                  />

                  {/* Shared Circular Photo + Status */}
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      layoutId="profile-avatar"
                      transition={transition}
                      className="h-28 w-28 rounded-full p-1 ring-1 ring-emerald-500/40 bg-gradient-to-b from-emerald-500/25 via-[#131820] to-[#0b0e13] shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                    >
                      <div className="h-full w-full overflow-hidden rounded-full border border-white/10 bg-[#0d1015]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={PROFILE.avatarUrl}
                          alt={PROFILE.name}
                          className="h-full w-full object-cover object-[50%_18%]"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      layoutId="profile-status"
                      transition={transition}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300"
                    >
                      <span className="status-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{PROFILE.status}</span>
                    </motion.div>
                  </div>

                  {/* Shared Identity + Compact Bio */}
                  <div className="text-center">
                    <motion.div layoutId="profile-identity" layout="position" transition={transition}>
                      <h2 className="text-xl font-extrabold tracking-tight text-slate-100">
                        {PROFILE.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-emerald-400">
                        {PROFILE.role} · {PROFILE.company}
                      </p>
                    </motion.div>

                    <motion.p
                      layoutId="profile-bio"
                      layout="position"
                      transition={transition}
                      className="mt-2.5 text-xs leading-relaxed text-slate-400"
                    >
                      {PROFILE.shortBio}
                    </motion.p>
                  </div>

                  {/* Metadata */}
                  <div className="space-y-1.5 border-y border-[#1c222c] py-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Company</span>
                      <a
                        href={PROFILE.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-slate-100 hover:text-emerald-400"
                      >
                        {PROFILE.company}
                      </a>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Education</span>
                      <span className="font-mono font-semibold text-slate-200">
                        {PROFILE.degree}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPin className="h-3 w-3" /> Location
                      </span>
                      <span className="font-medium text-slate-200">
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
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#1c222c] bg-[#131820] text-xs font-semibold text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-400"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#1c222c] bg-[#131820] text-xs font-semibold text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-400"
                      >
                        <LinkedInIcon className="h-3.5 w-3.5" />
                        In
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#1c222c] bg-[#131820] text-xs font-semibold text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-400 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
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
                      className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 text-xs font-bold text-emerald-950 transition hover:bg-emerald-400"
                    >
                      Get in Touch
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </motion.div>

                  {/* Subtle keyboard jump shortcut (no navbar!) */}
                  <button
                    type="button"
                    onClick={() => setCmdOpen(true)}
                    className="flex items-center justify-between rounded-xl border border-[#1a202a] bg-[#0a0d12] px-3 py-2 font-mono text-[11px] text-slate-500 transition hover:border-emerald-500/40 hover:text-slate-300 cursor-pointer"
                  >
                    <span>Quick Jump</span>
                    <span className="inline-flex items-center gap-0.5 text-slate-400">
                      <Command className="h-3 w-3" />K
                    </span>
                  </button>
                </motion.aside>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* ================= LOWER CONTENT GRID (Left 320px Reserved for Fixed Card) ================= */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
          <div aria-hidden="true" className="hidden lg:block" />
          <main className="flex flex-col gap-24">{children}</main>
        </div>
      </div>

      {/* Silent global Ctrl+K / Cmd+K Command Palette */}
      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </LayoutGroup>
  );
}
