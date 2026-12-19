"use client";

import { useState } from "react";
import {
  Briefcase,
  Command,
  FileText,
  FolderGit2,
  Home,
  Layers,
  Mail,
} from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "stack", label: "Stack", icon: Layers },
  { id: "notes", label: "Notes", icon: FileText },
  { id: "contact", label: "Contact", icon: Mail },
];

export function TopNav() {
  const [active, setActive] = useState("home");
  const [cmdOpen, setCmdOpen] = useState(false);

  const handleJump = (id: string) => {
    setActive(id);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <div className="sticky top-4 z-40 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#222732] bg-[#0c0e12]/85 p-1.5 shadow-[0_12px_34px_rgba(0,0,0,0.55)] backdrop-blur-md"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleJump(id)}
                title={label}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-emerald-500 font-semibold text-emerald-950"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}

          {/* Opens the real Ctrl+K / Cmd+K Command Palette */}
          <button
            type="button"
            title="Open Command Palette (Ctrl+K / ⌘K)"
            onClick={() => setCmdOpen(true)}
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-[#2d3442] bg-[#151922] px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-400 cursor-pointer"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>
        </nav>
      </div>

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </>
  );
}
