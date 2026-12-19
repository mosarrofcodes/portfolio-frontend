"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { PROFILE } from "@/config/profile";

function GitHubIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.02C22 6.48 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

// Compact docked profile card shown in the sticky left column once scrolled past the Hero
export function ProfileCard() {
  const [copied, setCopied] = useState(false);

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
    <aside className="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-[#1f2530] bg-[#0d1015]/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
      {/* Subtle top emerald specular line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"
      />

      {/* Compact Studio Portrait */}
      <div className="relative aspect-[1/0.86] w-full overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0b241d] to-[#0c1017]">
        {PROFILE.avatarUrl ? (
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            className="h-full w-full object-cover"
          />
        ) : null}

        <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0c10]/85 px-2.5 py-1 text-[11px] font-semibold text-slate-100 backdrop-blur-md">
          <span className="status-pulse h-2 w-2 rounded-full bg-emerald-500" />
          {PROFILE.status}
        </div>
      </div>

      {/* Combined Compact Identity + Bio */}
      <div>
        <h2 className="text-xl font-extrabold tracking-tight text-slate-100">
          {PROFILE.name}
        </h2>
        <p className="mt-0.5 text-xs font-semibold text-emerald-400">
          {PROFILE.role}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          {PROFILE.bio}
        </p>
      </div>

      {/* Metadata */}
      <div className="space-y-1.5 border-y border-[#1c222c] py-3 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400">Education</span>
          <span className="font-mono font-semibold text-slate-100">
            {PROFILE.degree}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400">Location</span>
          <span className="font-semibold text-slate-100">{PROFILE.location}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400">Backend</span>
          <span className="font-mono font-semibold text-slate-100">
            {PROFILE.coreBackend}
          </span>
        </div>
      </div>

      {/* Quick Socials & Resume */}
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#1c222c] bg-[#131820] text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-400"
          >
            <GitHubIcon />
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#1c222c] bg-[#131820] text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-400"
          >
            <LinkedInIcon />
            In
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#1c222c] bg-[#131820] text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-400 cursor-pointer"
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
          href={PROFILE.resumeUrl}
          className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 text-xs font-bold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-emerald-400"
        >
          Download Resume
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </aside>
  );
}
