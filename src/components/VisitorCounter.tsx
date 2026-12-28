"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, ChevronDown, Users } from "lucide-react";
import { NumberTicker } from "@/components/affectui/number-ticker";

interface DailyVisitPoint {
  date: string;
  label: string;
  count: number;
}

interface VisitStats {
  today: number;
  total: number;
  date?: string;
  history?: DailyVisitPoint[];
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
            // Ignore storage errors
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

export default function VisitorCounter() {
  const [stats, setStats] = useState<VisitStats | null>(cachedStats);
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const history = stats?.history ?? [];
  const maxDayCount = Math.max(1, ...history.map((d) => d.count));
  const sevenDaySum = history.reduce((acc, d) => acc + d.count, 0);
  const activePoint =
    hoveredIdx !== null ? history[hoveredIdx] : history[history.length - 1] ?? null;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          stats
            ? `${stats.today} visitors today, ${stats.total} total visitors. Click to view 7-day trend`
            : "Loading visitor counter"
        }
        title="Click to inspect 7-day unique visitor trend (IST)"
        className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-full bg-white/95 border shadow-2xs text-[11px] font-mono text-gray-600 whitespace-nowrap select-none transition-all cursor-pointer ${
          open
            ? "border-[#007a7a] ring-2 ring-[#007a7a]/15"
            : "border-gray-200/90 hover:border-[#007a7a]/50"
        }`}
      >
        <span className="inline-flex items-center gap-1 text-[#007a7a]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#05ce91] animate-pulse" aria-hidden="true" />
          <Users className="w-3 h-3 hidden sm:inline" aria-hidden="true" />
        </span>

        <span className="inline-flex items-baseline gap-1">
          <span className="font-bold text-[#007a7a]">
            {stats ? <NumberTicker value={stats.today} locale="en-IN" duration={700} /> : "—"}
          </span>
          <span className="text-[10px] text-gray-400">today</span>
        </span>

        <span className="h-3 w-px bg-gray-200" aria-hidden="true" />

        <span className="inline-flex items-baseline gap-1">
          <span className="font-bold text-gray-800">
            {stats ? <NumberTicker value={stats.total} locale="en-IN" duration={850} /> : "—"}
          </span>
          <span className="text-[10px] text-gray-400">total</span>
        </span>

        <ChevronDown
          className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180 text-[#007a7a]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Clickable 7-Day Visitor Activity Popover (transitions.dev origin-aware motion) */}
      {open && (
        <div
          role="dialog"
          aria-label="7-day unique visitor statistics"
          className="t-popover absolute right-0 mt-2 w-72 sm:w-80 rounded-xl bg-white border border-gray-200 shadow-xl p-4 z-50 text-left"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
              <BarChart3 className="w-3.5 h-3.5 text-[#007a7a]" />
              <span>Unique Visitors (IST)</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gray-50 border border-gray-200 text-gray-500">
              {stats?.storage === "redis" ? "Upstash Redis" : "Local Session"}
            </span>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-3 gap-2 my-3 text-center font-mono">
            <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
              <div className="text-sm font-bold text-[#007a7a]">
                {stats ? <NumberTicker value={stats.today} locale="en-IN" duration={500} /> : "0"}
              </div>
              <div className="text-[10px] text-gray-500">Today</div>
            </div>
            <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
              <div className="text-sm font-bold text-gray-800">
                <NumberTicker value={sevenDaySum} locale="en-IN" duration={550} />
              </div>
              <div className="text-[10px] text-gray-500">7 Days</div>
            </div>
            <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
              <div className="text-sm font-bold text-gray-900">
                {stats ? <NumberTicker value={stats.total} locale="en-IN" duration={600} /> : "0"}
              </div>
              <div className="text-[10px] text-gray-500">All Time</div>
            </div>
          </div>

          {/* 7-Day Interactive Animated Bar Chart */}
          <div className="pt-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 mb-2">
              <span>Last 7 days</span>
              {activePoint && (
                <span className="text-[#007a7a] font-semibold">
                  {activePoint.label}: {activePoint.count} {activePoint.count === 1 ? "person" : "people"}
                </span>
              )}
            </div>

            <div className="grid grid-cols-7 gap-1.5 items-end h-20 pt-2 px-1 bg-gray-50/70 rounded-lg border border-gray-100">
              {history.map((point, idx) => {
                const isToday = idx === history.length - 1;
                const isHovered = hoveredIdx === idx;
                const heightPct =
                  point.count === 0 ? 10 : Math.max(18, Math.round((point.count / maxDayCount) * 100));

                return (
                  <div
                    key={point.date}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="flex flex-col items-center justify-end h-full gap-1 cursor-pointer group"
                    title={`${point.date}: ${point.count} unique visitors`}
                  >
                    <div className="w-full flex-1 flex items-end justify-center">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full max-w-[18px] rounded-t-sm transition-all duration-300 ${
                          isToday
                            ? "bg-gradient-to-t from-[#007a7a] to-[#05ce91]"
                            : isHovered
                            ? "bg-[#007a7a]"
                            : point.count > 0
                            ? "bg-[#007a7a]/45 group-hover:bg-[#007a7a]"
                            : "bg-gray-200"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[9px] font-mono leading-none pb-1 ${
                        isToday || isHovered ? "text-[#007a7a] font-bold" : "text-gray-400"
                      }`}
                    >
                      {isToday ? "Now" : point.label.split(" ")[1] || point.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[10px] text-gray-400 mt-2.5 leading-snug">
            Counts unique visitors per IST day (bot-filtered, deduplicated across refreshes).
          </p>
        </div>
      )}
    </div>
  );
}
