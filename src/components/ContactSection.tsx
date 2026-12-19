"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { PROFILE } from "@/config/profile";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(null);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setSuccess(data.message || "Message sent!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to send message."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-5xl">
          <span className="block text-slate-100">LET&apos;S BUILD</span>
          <span className="block text-[#2b3240]">TOGETHER</span>
        </h2>
        <a
          href={`mailto:${PROFILE.email}`}
          className="font-mono text-xs text-slate-400 transition hover:text-emerald-400"
        >
          {PROFILE.email}
        </a>
      </div>

      <div className="rounded-3xl border border-[#1b1f27] bg-[#0e1116] p-6 sm:p-7">
        <p className="mb-5 text-sm text-slate-400">
          Have a software engineering opportunity, technical project, or
          collaboration in mind? Send a message directly below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-emerald-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-400"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role or project..."
              className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-emerald-500"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-4 py-2.5 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-bold text-emerald-950 transition hover:bg-emerald-400 disabled:opacity-60 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#1b1f27] pt-6 text-xs text-slate-500">
        <span>
          © 2026 {PROFILE.name} · Software Engineer @ {PROFILE.company}
        </span>
        <span className="font-mono">{PROFILE.location}</span>
      </footer>
    </section>
  );
}
