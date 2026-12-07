"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Note } from "@/types/portfolio";

export function NotesSection() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  useEffect(() => {
    let mounted = true;
    apiFetch<{ notes: Note[] }>("/api/notes")
      .then((data) => {
        if (mounted) setNotes(data.notes);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNote(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="notes" className="scroll-mt-28">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-5xl">
          <span className="block text-slate-100">ENGINEERING</span>
          <span className="block text-[#2b3240]">NOTES</span>
        </h2>
        <span className="font-mono text-xs text-slate-500">GET /api/notes</span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-24 animate-pulse rounded-2xl border border-[#1b1f27] bg-[#0e1116]"
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {notes.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setActiveNote(note)}
              className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 rounded-2xl border border-[#1b1f27] bg-[#0e1116]/75 p-5 text-left transition hover:border-[#2d3442] hover:bg-[#12161e] cursor-pointer"
            >
              <div>
                <h3 className="text-lg font-bold tracking-tight text-slate-100 transition group-hover:text-emerald-400">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {note.excerpt}
                </p>
                <div className="mt-3 flex items-center gap-4 font-mono text-xs text-slate-500">
                  <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                  <span>·</span>
                  <span>{note.readTime}</span>
                </div>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-emerald-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-emerald-500/10">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Simple Reader Modal */}
      {activeNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveNote(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#2b3342] bg-[#0f131a] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-emerald-400">
                  {activeNote.readTime}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-100">
                  {activeNote.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label="Close article"
                className="rounded-lg border border-[#2b3342] p-1.5 text-slate-400 hover:text-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-300">
              {activeNote.content}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
