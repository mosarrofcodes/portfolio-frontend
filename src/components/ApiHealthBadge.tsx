"use client";

import { useCallback, useEffect, useState } from "react";
import { Database, RefreshCw } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface HealthResponse {
  status: "ok" | "degraded";
  database: "connected" | "disconnected";
  timestamp: string;
}

export function ApiHealthBadge() {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const checkHealth = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      // Sends: GET http://localhost:5000/api/health
      const result = await apiFetch<HealthResponse>("/api/health");
      setData(result);
    } catch {
      setData(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const isHealthy = data?.status === "ok" && data?.database === "connected";

  return (
    <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-[#1f2530] bg-[#0e1116] px-4 py-2 font-mono text-xs text-slate-300">
      <span className="inline-flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            loading
              ? "animate-pulse bg-amber-400"
              : isHealthy
              ? "bg-emerald-500 shadow-[0_0_8px_#10b981]"
              : "bg-rose-500"
          }`}
        />
        {loading && "Checking API..."}
        {!loading && isHealthy && "API: 200 OK"}
        {!loading && error && "API: Offline (start backend on :5000)"}
        {!loading && !error && !isHealthy && "API: Degraded"}
      </span>

      <span className="text-slate-600">|</span>

      <span className="inline-flex items-center gap-1.5">
        <Database className="h-3.5 w-3.5 text-emerald-400" />
        {loading
          ? "PostgreSQL..."
          : isHealthy
          ? "PostgreSQL Connected"
          : "DB Disconnected"}
      </span>

      <button
        type="button"
        onClick={checkHealth}
        disabled={loading}
        title="Re-fetch GET /api/health"
        className="ml-1 inline-flex items-center gap-1 rounded-md border border-[#2b3342] bg-[#151922] px-2 py-0.5 text-slate-300 transition hover:border-emerald-500/60 hover:text-emerald-400 disabled:opacity-50"
      >
        <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
        Ping
      </button>
    </div>
  );
}
