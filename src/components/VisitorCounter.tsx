"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";

interface VisitStats {
  today: number;
  total: number;
  date?: string;
  storage?: "redis" | "memory" | "error";
}

const VISITOR_ID_KEY = "portfolio_visitor_id";
const VISITED_DAY_KEY = "portfolio_visited_day_ist";

let inflightFetch: Promise<VisitStats | null> | null = null;
let cachedStats: VisitStats | null = null;

function getTodayISTClient(): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const year = parts.find((p) => p.type === "year")?.value ?? "";
    const month = parts.find((p) => p.type === "month")?.value ?? "";
    const day = parts.find((p) => p.type === "day")?.value ?? "";
    return `${year}-${month}-${day}`;
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_ID_KEY, generated);
    return generated;
  } catch {
    return "";
  }
}

async function fetchOrRecordVisits(): Promise<VisitStats | null> {
  if (cachedStats) return cachedStats;
  if (inflightFetch) return inflightFetch;

  inflightFetch = (async () => {
    try {
      const todayIst = getTodayISTClient();
      let alreadyCountedToday = false;
      try {
        alreadyCountedToday = window.localStorage.getItem(VISITED_DAY_KEY) === todayIst;
      } catch {
        alreadyCountedToday = false;
      }

      const vid = getOrCreateVisitorId();
      const method = alreadyCountedToday ? "GET" : "POST";

      const res = await fetch("/api/visits", {
        method,
        headers: vid ? { "x-visitor-id": vid } : undefined,
        cache: "no-store",
      });

      if (!res.ok) return null;
      const data = (await res.json()) as VisitStats;

      if (typeof data.today === "number" && typeof data.total === "number") {
        cachedStats = data;
        if (!alreadyCountedToday) {
          try {
            window.localStorage.setItem(VISITED_DAY_KEY, data.date || todayIst);
          } catch {
            // Ignore storage quota / privacy mode errors
          }
        }
        return data;
      }
      return null;
    } catch {
      return null;
    } finally {
      inflightFetch = null;
    }
  })();

  return inflightFetch;
}

function formatCount(n: number): string {
  return new Intl.NumberFormat("en-IN").format(n);
}

export default function VisitorCounter() {
  const [stats, setStats] = useState<VisitStats | null>(cachedStats);

  useEffect(() => {
    let active = true;
    fetchOrRecordVisits().then((result) => {
      if (active && result) {
        setStats(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const tooltip =
    stats?.storage === "memory"
      ? "Unique visitors today (IST) · All-time total (connect Upstash Redis on Vercel for persistence)"
      : "Unique visitors today (IST) · All-time total";

  return (
    <div
      title={tooltip}
      aria-label={
        stats
          ? `${stats.today} visitors today, ${stats.total} total visitors`
          : "Loading visitor counter"
      }
      className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-full bg-white/95 border border-gray-200/90 shadow-2xs text-[11px] font-mono text-gray-600 whitespace-nowrap select-none"
    >
      <span className="inline-flex items-center gap-1 text-[#007a7a]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#05ce91] animate-pulse" aria-hidden="true" />
        <Users className="w-3 h-3 hidden sm:inline" aria-hidden="true" />
      </span>

      <span className="inline-flex items-baseline gap-1">
        <span className="font-bold text-[#007a7a]">
          {stats ? formatCount(stats.today) : "—"}
        </span>
        <span className="text-[10px] text-gray-400">today</span>
      </span>

      <span className="h-3 w-px bg-gray-200" aria-hidden="true" />

      <span className="inline-flex items-baseline gap-1">
        <span className="font-bold text-gray-800">
          {stats ? formatCount(stats.total) : "—"}
        </span>
        <span className="text-[10px] text-gray-400">total</span>
      </span>
    </div>
  );
}
