import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BOT_PATTERN =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|linkedinbot|twitterbot|lighthouse|pagespeed|headlesschrome|vercel-screenshot|uptimerobot|pingdom|curl|wget|python-requests|axios|go-http-client/i;

const KEY_PREFIX = "portfolio:visits";
const DAILY_SET_TTL_SECONDS = 60 * 60 * 24 * 90; // Keep daily unique sets for 90 days

export interface DailyVisitPoint {
  date: string;
  label: string;
  count: number;
}

interface LocalVisitorStore {
  total: number;
  dailySets: Record<string, Set<string>>;
}

declare global {
  var __portfolioVisitorStore: LocalVisitorStore | undefined;
}

function getLocalStore(): LocalVisitorStore {
  if (!globalThis.__portfolioVisitorStore) {
    globalThis.__portfolioVisitorStore = {
      total: 0,
      dailySets: {},
    };
  }
  return globalThis.__portfolioVisitorStore;
}

function formatDateKeyIST(dateObj: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(dateObj);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

function formatShortLabelIST(dateObj: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    month: "short",
    day: "numeric",
  }).format(dateObj);
}

/** Returns the last 7 IST days oldest → newest (index 6 is today). */
function getLast7DaysIST(): Array<{ date: string; label: string }> {
  const now = Date.now();
  const days: Array<{ date: string; label: string }> = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(now - offset * 86_400_000);
    days.push({
      date: formatDateKeyIST(d),
      label: offset === 0 ? "Today" : formatShortLabelIST(d),
    });
  }
  return days;
}

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function runRedisPipeline(
  config: { url: string; token: string },
  commands: Array<Array<string | number>>
): Promise<Array<{ result?: unknown; error?: string }>> {
  const res = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Upstash Redis error: HTTP ${res.status}`);
  }

  return (await res.json()) as Array<{ result?: unknown; error?: string }>;
}

function buildVisitorFingerprint(request: NextRequest, dayKey: string): string {
  const clientVid = request.headers.get("x-visitor-id")?.trim() || "";
  const validClientVid = /^[a-zA-Z0-9_-]{8,64}$/.test(clientVid) ? clientVid : "";

  const forwardedFor = request.headers.get("x-forwarded-for") || "";
  const ip = forwardedFor.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const userAgent = request.headers.get("user-agent") || "unknown";

  const rawIdentity = validClientVid ? `vid:${validClientVid}` : `net:${ip}|${userAgent}`;
  return createHash("sha256").update(`${dayKey}:${rawIdentity}`).digest("hex").slice(0, 24);
}

async function readCounts(): Promise<{
  today: number;
  total: number;
  date: string;
  history: DailyVisitPoint[];
  storage: "redis" | "memory";
}> {
  const days = getLast7DaysIST();
  const todayKey = days[days.length - 1].date;
  const redis = getRedisConfig();
  const totalRedisKey = `${KEY_PREFIX}:total`;

  if (redis) {
    const commands: Array<Array<string | number>> = [
      ...days.map((d) => ["SCARD", `${KEY_PREFIX}:day:${d.date}`]),
      ["GET", totalRedisKey],
    ];
    const results = await runRedisPipeline(redis, commands);
    const history: DailyVisitPoint[] = days.map((d, idx) => {
      const count = Number(results[idx]?.result ?? 0);
      return {
        date: d.date,
        label: d.label,
        count: Number.isFinite(count) ? count : 0,
      };
    });
    const today = history[history.length - 1]?.count ?? 0;
    const rawTotal = Number(results[days.length]?.result ?? 0);
    return {
      today,
      total: Number.isFinite(rawTotal) ? Math.max(rawTotal, today) : today,
      date: todayKey,
      history,
      storage: "redis",
    };
  }

  const store = getLocalStore();
  const history: DailyVisitPoint[] = days.map((d) => ({
    date: d.date,
    label: d.label,
    count: store.dailySets[d.date]?.size ?? 0,
  }));
  const today = history[history.length - 1]?.count ?? 0;
  return {
    today,
    total: Math.max(store.total, today),
    date: todayKey,
    history,
    storage: "memory",
  };
}

async function recordVisit(fingerprint: string): Promise<{
  today: number;
  total: number;
  date: string;
  history: DailyVisitPoint[];
  counted: boolean;
  storage: "redis" | "memory";
}> {
  const days = getLast7DaysIST();
  const todayKey = days[days.length - 1].date;
  const redis = getRedisConfig();
  const dayRedisKey = `${KEY_PREFIX}:day:${todayKey}`;
  const totalRedisKey = `${KEY_PREFIX}:total`;

  if (redis) {
    const addResults = await runRedisPipeline(redis, [
      ["SADD", dayRedisKey, fingerprint],
      ["EXPIRE", dayRedisKey, DAILY_SET_TTL_SECONDS],
    ]);

    const added = Number(addResults[0]?.result ?? 0) === 1;
    if (added) {
      await runRedisPipeline(redis, [["INCR", totalRedisKey]]);
    }

    const latest = await readCounts();
    return { ...latest, counted: added };
  }

  const store = getLocalStore();
  if (!store.dailySets[todayKey]) {
    store.dailySets[todayKey] = new Set<string>();
  }

  const isNewToday = !store.dailySets[todayKey].has(fingerprint);
  if (isNewToday) {
    store.dailySets[todayKey].add(fingerprint);
    store.total += 1;
  }

  const latest = await readCounts();
  return { ...latest, counted: isNewToday };
}

export async function GET() {
  try {
    const data = await readCounts();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    console.error("Failed to read visitor counts:", error);
    const days = getLast7DaysIST();
    return NextResponse.json(
      {
        today: 0,
        total: 0,
        date: days[days.length - 1].date,
        history: days.map((d) => ({ ...d, count: 0 })),
        storage: "error",
      },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}

export async function POST(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") || "";
  const days = getLast7DaysIST();
  const todayKey = days[days.length - 1].date;

  try {
    if (BOT_PATTERN.test(userAgent)) {
      const current = await readCounts();
      return NextResponse.json(
        { ...current, counted: false },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }

    const fingerprint = buildVisitorFingerprint(request, todayKey);
    const result = await recordVisit(fingerprint);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    console.error("Failed to record visit:", error);
    return NextResponse.json(
      {
        today: 0,
        total: 0,
        date: todayKey,
        history: days.map((d) => ({ ...d, count: 0 })),
        counted: false,
        storage: "error",
      },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}
