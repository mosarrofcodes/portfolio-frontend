"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  LogOut,
  Mail,
  Plus,
  Trash2,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { AdminUser, ContactMessage, Project } from "@/types/portfolio";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Add Project form state
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [architecture, setArchitecture] = useState("");
  const [impact, setImpact] = useState("");
  const [stackText, setStackText] = useState("Next.js, Express.js, PostgreSQL");
  const [githubUrl, setGithubUrl] = useState("");

  const loadData = useCallback(async () => {
    try {
      const me = await apiFetch<{ admin: AdminUser }>("/api/auth/me");
      setAdmin(me.admin);

      const [projRes, msgRes] = await Promise.all([
        apiFetch<{ projects: Project[] }>("/api/projects"),
        apiFetch<{ messages: ContactMessage[] }>("/api/admin/messages"),
      ]);
      setProjects(projRes.projects);
      setMessages(msgRes.messages);
    } catch {
      router.replace("/admin/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);

    try {
      const stack = stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await apiFetch<{ project: Project }>("/api/admin/projects", {
        method: "POST",
        body: JSON.stringify({
          title,
          subtitle,
          description,
          architecture,
          impact,
          stack,
          githubUrl,
        }),
      });

      setProjects((prev) => [res.project, ...prev]);
      setTitle("");
      setSubtitle("");
      setDescription("");
      setArchitecture("");
      setImpact("");
      setGithubUrl("");
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Could not add project"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    await apiFetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleMarkRead = async (id: string) => {
    await apiFetch(`/api/admin/messages/${id}/read`, { method: "PATCH" });
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
  };

  const handleDeleteMessage = async (id: string) => {
    await apiFetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const handleLogout = async () => {
    await apiFetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center font-mono text-xs text-slate-400">
        Verifying JWT session...
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1b1f27] pb-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View Public Portfolio
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-100">
            Admin Dashboard
          </h1>
          <p className="font-mono text-xs text-emerald-400">
            Signed in as {admin?.email} · JWT Protected CRUD
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-[#2d3442] bg-[#131820] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-rose-500/60 hover:text-rose-300 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </button>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* LEFT: Add Project Form (POST /api/admin/projects) */}
        <section className="rounded-2xl border border-[#1f2530] bg-[#0d1015] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-100">
              <Plus className="h-4 w-4 text-emerald-400" />
              Add Project
            </h2>
            <span className="font-mono text-xs text-slate-500">
              POST /api/admin/projects
            </span>
          </div>

          <form onSubmit={handleAddProject} className="space-y-3">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Project Title (e.g. CloudVault)"
              className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            />
            <input
              required
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Short Subtitle"
              className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            />
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (10+ characters)"
              className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            />
            <input
              required
              value={architecture}
              onChange={(e) => setArchitecture(e.target.value)}
              placeholder="Architecture (e.g. Next.js -> Express -> PostgreSQL)"
              className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                required
                value={impact}
                onChange={(e) => setImpact(e.target.value)}
                placeholder="Impact (e.g. <20ms latency)"
                className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
              />
              <input
                required
                value={stackText}
                onChange={(e) => setStackText(e.target.value)}
                placeholder="Stack (comma separated)"
                className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
              />
            </div>
            <input
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="GitHub URL (optional)"
              className="w-full rounded-xl border border-[#232936] bg-[#131820] px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            />

            {formError && (
              <p className="text-xs text-rose-400">{formError}</p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="h-10 w-full rounded-xl bg-emerald-500 text-xs font-bold text-emerald-950 hover:bg-emerald-400 disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Saving to PostgreSQL..." : "Create Project"}
            </button>
          </form>

          {/* Existing Projects List */}
          <div className="mt-6 space-y-2 border-t border-[#1b1f27] pt-5">
            <h3 className="font-mono text-xs uppercase text-slate-500">
              Existing Projects ({projects.length})
            </h3>
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#1b1f27] bg-[#131820] px-3.5 py-2.5"
              >
                <div>
                  <p className="text-sm font-bold text-slate-100">{p.title}</p>
                  <p className="text-xs text-slate-400">{p.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(p.id)}
                  title="Delete project"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-950/40 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT: Contact Inbox (GET / PATCH / DELETE /api/admin/messages) */}
        <section className="rounded-2xl border border-[#1f2530] bg-[#0d1015] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-100">
              <Mail className="h-4 w-4 text-emerald-400" />
              Contact Inbox ({messages.length})
            </h2>
            <span className="font-mono text-xs text-slate-500">
              GET /api/admin/messages
            </span>
          </div>

          {messages.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#1f2530] p-6 text-center text-xs text-slate-500">
              No contact messages yet. Submit one from your home page!
            </p>
          ) : (
            <div className="space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-4 ${
                    m.read
                      ? "border-[#1b1f27] bg-[#11151c]"
                      : "border-emerald-500/35 bg-emerald-950/15"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-slate-100">
                        {m.name}{" "}
                        {!m.read && (
                          <span className="ml-1 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                            NEW
                          </span>
                        )}
                      </p>
                      <p className="font-mono text-xs text-slate-400">
                        {m.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {!m.read && (
                        <button
                          type="button"
                          onClick={() => handleMarkRead(m.id)}
                          title="Mark as read"
                          className="rounded-lg p-1.5 text-emerald-400 hover:bg-emerald-500/15 cursor-pointer"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(m.id)}
                        title="Delete message"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-950/40 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
