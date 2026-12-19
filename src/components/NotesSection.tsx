"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { NOTES } from "@/data/portfolio";
import type { NoteItem } from "@/types/portfolio";

export function NotesSection() {
  const [activeNote, setActiveNote] = useState<NoteItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNote(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="notes" className="scroll-mt-12">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#f4f6f9]">
          Engineering Notes
        </h2>
        <span className="font-mono text-xs text-[#646e80]">Short Reads</span>
      </div>

      <div className="flex flex-col gap-3">
        {NOTES.map((note) => (
          <button
            key={note.slug}
            type="button"
            onClick={() => setActiveNote(note)}
            className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 rounded-[18px] border border-white/[0.075] bg-[#0e1117] px-5 py-4 text-left transition duration-200 hover:border-white/[0.16] hover:bg-[#131720] cursor-pointer"
          >
            <div>
              <h3 className="text-base font-bold tracking-[-0.01em] text-[#f4f6f9] transition group-hover:text-emerald-300">
                {note.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#a0a8b8]">
                {note.excerpt}
              </p>
              <div className="mt-2.5 flex items-center gap-2.5 font-mono text-xs text-[#646e80]">
                <span>{note.date}</span>
                <span>·</span>
                <span>{note.readTime}</span>
              </div>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#646e80] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>

      {activeNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveNote(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeNote.title}
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0e1117] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-emerald-300">
                  {activeNote.date} · {activeNote.readTime}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#f4f6f9]">
                  {activeNote.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label="Close note"
                className="rounded-lg border border-white/10 p-1.5 text-[#a0a8b8] hover:text-[#f4f6f9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-[#c6cdd9]">
              {activeNote.content}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
