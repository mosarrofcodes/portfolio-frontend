"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Database } from "lucide-react";
import { ApiHealthBadge } from "@/components/ApiHealthBadge";
import { PROFILE } from "@/config/profile";

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* Live Phase 2 API + PostgreSQL Status */}
        <div className="mb-6">
          <ApiHealthBadge />
        </div>

        {/* Iconic Sawad Two-Tone Stacked Display Heading */}
        <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-[-0.045em] sm:text-7xl">
          <span className="block text-slate-100">SYSTEMS &amp;</span>
          <span className="block text-[#2b3240]">FULL-STACK</span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
          I design and engineer production-grade web applications—from clean
          Next.js interfaces down to validated Express REST APIs and indexed
          PostgreSQL schemas.
        </p>

        {/* KPI Proof Strip */}
        <div className="mt-9 grid grid-cols-3 gap-5 border-t border-[#1b1f27] pt-7">
          {PROFILE.kpis.map((kpi) => (
            <div key={kpi.label}>
              <div className="text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">
                {kpi.value}
              </div>
              <div className="mt-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                {kpi.label}
              </div>
            </div>
          ))}
        </div>

        {/* 2 Signature Specialty Cards */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="#projects"
            className="group relative flex min-h-[188px] flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-[#0b261e] to-[#091713] p-6 text-emerald-50 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Database className="h-5 w-5" />
            </div>

            <div className="mt-6 flex items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold uppercase leading-tight tracking-tight">
                  Scalable APIs &amp; SQL
                </h2>
                <p className="mt-1.5 text-xs font-medium text-emerald-200/75">
                  Express.js · Zod · PostgreSQL · Prisma
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>

          <a
            href="#stack"
            className="group relative flex min-h-[188px] flex-col justify-between overflow-hidden rounded-2xl border border-[#2b3342] bg-gradient-to-br from-[#161b24] to-[#0f131a] p-6 text-slate-100 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-200">
              <Code2 className="h-5 w-5" />
            </div>

            <div className="mt-6 flex items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold uppercase leading-tight tracking-tight">
                  Fast Web Interfaces
                </h2>
                <p className="mt-1.5 text-xs font-medium text-slate-400">
                  Next.js · TypeScript · Tailwind · Motion
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
