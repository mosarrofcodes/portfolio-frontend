"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Search,
} from "lucide-react";
import { PROFILE } from "@/config/profile";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  icon: typeof Home;
  run: () => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const closePalette = () => {
    setQuery("");
    setActiveIndex(0);
    onOpenChange(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          setQuery("");
          setActiveIndex(0);
          onOpenChange(false);
        } else {
          onOpenChange(true);
        }
      } else if (e.key === "Escape" && open) {
        setQuery("");
        setActiveIndex(0);
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const scrollTo = (id: string) => {
      onOpenChange(false);
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      { id: "home", label: "Back to Top", hint: "#home", icon: Home, run: () => scrollTo("home") },
      { id: "projects", label: "Selected Products & Projects", hint: "#projects", icon: FolderGit2, run: () => scrollTo("projects") },
      { id: "experience", label: "Experience & Education", hint: "#experience", icon: Briefcase, run: () => scrollTo("experience") },
      { id: "stack", label: "Core Tech Stack", hint: "#stack", icon: Layers, run: () => scrollTo("stack") },
      { id: "notes", label: "Engineering Notes", hint: "#notes", icon: FileText, run: () => scrollTo("notes") },
      { id: "contact", label: "Contact Form", hint: "#contact", icon: Mail, run: () => scrollTo("contact") },
      {
        id: "copy-email",
        label: copied ? "Email Copied!" : "Copy Email Address",
        hint: PROFILE.email,
        icon: copied ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onOpenChange(false);
            }, 700);
          } catch {
            onOpenChange(false);
          }
        },
      },
      {
        id: "eduapplify",
        label: "Open EduApplify (Ruieon)",
        hint: "eduapplify.com",
        icon: ExternalLink,
        run: () => {
          onOpenChange(false);
          window.open(PROFILE.productUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "github",
        label: "Open GitHub Profile",
        hint: "github.com",
        icon: ExternalLink,
        run: () => {
          onOpenChange(false);
          window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
        },
      },
    ];
  }, [copied, onOpenChange]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={closePalette}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#2b3342] bg-[#0f131a] shadow-[0_28px_64px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[#1f2530] px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to a section or open a link..."
            className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={closePalette}
            className="rounded-md border border-[#2b3342] px-1.5 py-0.5 font-mono text-[11px] text-slate-400 hover:text-slate-100 cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500">
              No matching commands.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition cursor-pointer ${
                    isSelected
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#1f2530] px-4 py-2 font-mono text-[11px] text-slate-500">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>Ctrl+K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
