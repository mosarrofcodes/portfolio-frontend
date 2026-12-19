"use client";

import { ReactNode, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Mail } from "lucide-react";
import { ApiHealthBadge } from "@/components/ApiHealthBadge";
import { ProfileCard } from "@/components/ProfileCard";
import { PROFILE } from "@/config/profile";

function GitHubIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.02C22 6.48 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  // Track how far the top Hero has scrolled out of view (0 = top, 1 = scrolled past)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Spring-smooth scroll progress for a silky, weighted Apple-like motion
  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.45,
  });

  // Hero left photo: glides down and scales slightly toward docked card size
  const photoY = useTransform(smooth, [0, 0.85], [0, 56]);
  const photoScale = useTransform(smooth, [0, 0.85], [1, 0.86]);
  const photoOpacity = useTransform(smooth, [0.18, 0.72], [1, 0]);

  // Hero right bio: glides left + down to visually merge with the photo into the left card
  const bioX = useTransform(smooth, [0, 0.85], [0, -52]);
  const bioY = useTransform(smooth, [0, 0.85], [0, 34]);
  const bioScale = useTransform(smooth, [0, 0.85], [1, 0.94]);
  const bioOpacity = useTransform(smooth, [0.18, 0.72], [1, 0]);

  // Docked sticky left card: materializes smoothly into its fixed left position on scroll
  const dockOpacity = useTransform(smooth, [0.36, 0.82], [0, 1]);
  const dockY = useTransform(smooth, [0.36, 0.85], [-40, 0]);
  const dockScale = useTransform(smooth, [0.36, 0.85], [0.92, 1]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="mx-auto max-w-[1120px] px-6">
      {/* ================= TOP FULL-WIDTH HERO ================= */}
      {/* Left = Studio Profile Photo | Right = Identity, Bio, KPIs & CTAs */}
      <section
        id="home"
        ref={heroRef}
        className="scroll-mt-28 py-12 lg:grid lg:min-h-[calc(100vh-112px)] lg:grid-cols-[360px_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-16"
      >
        {/* HERO LEFT: Large Profile Photo */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: photoY, scale: photoScale, opacity: photoOpacity }
          }
          className="mx-auto mb-8 w-full max-w-[340px] lg:mx-0 lg:mb-0 lg:max-w-none will-change-transform"
        >
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-[#0b241d] to-[#0c1017] p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl">
              {PROFILE.avatarUrl ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover"
                />
              ) : null}

              {/* Subtle bottom gradient for crisp status readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
              />

              <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0c10]/85 px-3.5 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-md">
                <span className="status-pulse h-2 w-2 rounded-full bg-emerald-500" />
                {PROFILE.status}
              </div>
            </div>
          </div>
        </motion.div>

        {/* HERO RIGHT: Bio Data, Headline, Actions & KPIs */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { x: bioX, y: bioY, scale: bioScale, opacity: bioOpacity }
          }
          className="will-change-transform"
        >
          <div className="mb-5">
            <ApiHealthBadge />
          </div>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
            {PROFILE.name} · {PROFILE.role}
          </p>

          <h1 className="mt-3 text-5xl font-black uppercase leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            <span className="block text-slate-100">SYSTEMS &amp;</span>
            <span className="block text-[#2b3240]">FULL-STACK</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
            {PROFILE.bio}
          </p>

          {/* Quick Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-500 px-5 text-xs font-bold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              Download Resume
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
                  Copied Email
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  Copy Email
                </>
              )}
            </button>
          </div>

          {/* KPI Proof Strip */}
          <div className="mt-8 grid grid-cols-3 gap-5 border-t border-[#1b1f27] pt-6">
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
          </div>

          {/* Subtle scroll cue on desktop */}
          <div className="mt-7 hidden items-center gap-2 font-mono text-xs text-slate-500 lg:inline-flex">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-emerald-400" />
            <span>Scroll to explore — profile docks cleanly on the left</span>
          </div>
        </motion.div>
      </section>

      {/* ================= SCROLLING CONTENT + DOCKED STICKY LEFT CARD ================= */}
      <div className="mt-4 grid grid-cols-1 items-start gap-12 lg:grid-cols-[332px_minmax(0,1fr)] lg:gap-16">
        {/* Desktop-only Sticky Docked Card (zero layout shift: width is always reserved) */}
        <div className="hidden lg:sticky lg:top-24 lg:block">
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { opacity: dockOpacity, y: dockY, scale: dockScale }
            }
            className="will-change-transform"
          >
            <ProfileCard />
          </motion.div>
        </div>

        {/* Right Scrollable Sections (Specialty Cards, Projects, Experience, Stack, Notes, Contact) */}
        <main className="flex flex-col gap-20">{children}</main>
      </div>
    </div>
  );
}
