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
      if (!res.ok) throw new Error(data.error || "Failed to send message.");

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
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#f4f6f9]">
          Get in Touch
        </h2>
        <a
          href={`mailto:${PROFILE.email}`}
          className="font-mono text-xs text-emerald-300 transition hover:underline"
        >
          {PROFILE.email}
        </a>
      </div>

      <div className="rounded-[22px] border border-white/[0.075] bg-[#0e1117] p-6">
        <p className="mb-5 text-sm text-[#a0a8b8]">
          Have a software engineering role, technical project, or collaboration
          in mind? Drop a note below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646e80]"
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
                className="w-full rounded-xl border border-white/10 bg-[#151a24] px-3.5 py-2.5 text-sm text-[#f4f6f9] outline-none transition placeholder:text-[#646e80] focus:border-emerald-400/60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646e80]"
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
                className="w-full rounded-xl border border-white/10 bg-[#151a24] px-3.5 py-2.5 text-sm text-[#f4f6f9] outline-none transition placeholder:text-[#646e80] focus:border-emerald-400/60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646e80]"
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
              className="w-full rounded-xl border border-white/10 bg-[#151a24] px-3.5 py-2.5 text-sm text-[#f4f6f9] outline-none transition placeholder:text-[#646e80] focus:border-emerald-400/60"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/30 px-4 py-2.5 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#f4f6f9] text-sm font-bold text-[#08090c] transition hover:bg-white disabled:opacity-60 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.075] pt-6 text-xs text-[#646e80]">
        <span>
          © 2026 {PROFILE.name} · Software Engineer @ {PROFILE.company}
        </span>
        <span className="font-mono">{PROFILE.location}</span>
      </footer>
    </section>
  );
}
