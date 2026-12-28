import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BOT_PATTERN =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|linkedinbot|twitterbot|lighthouse|pagespeed|headlesschrome|vercel-screenshot|uptimerobot|pingdom|curl|wget|python-requests|axios|go-http-client/i;

const KEY_PREFIX = "portfolio:visits";
const DAILY_SET_TTL_SECONDS = 60 * 60 * 24 * 90; // Keep daily unique sets for 90 days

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

/** Returns YYYY-MM-DD in IST (Asia/Kolkata) so daily resets match India local time. */
function getTodayKeyIST(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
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

  // Prefer anonymous client visitor ID (handles shared corporate NAT/Wi-Fi accurately),
  // falling back to IP + User-Agent when no client ID is provided.
  const rawIdentity = validClientVid ? `vid:${validClientVid}` : `net:${ip}|${userAgent}`;
  return createHash("sha256").update(`${dayKey}:${rawIdentity}`).digest("hex").slice(0, 24);
}

async function readCounts(dayKey: string): Promise<{
  today: number;
  total: number;
  storage: "redis" | "memory";
}> {
  const redis = getRedisConfig();
  const dayRedisKey = `${KEY_PREFIX}:day:${dayKey}`;
  const totalRedisKey = `${KEY_PREFIX}:total`;

  if (redis) {
    const results = await runRedisPipeline(redis, [
      ["SCARD", dayRedisKey],
      ["GET", totalRedisKey],
    ]);
    const today = Number(results[0]?.result ?? 0);
    const total = Number(results[1]?.result ?? 0);
    return {
      today: Number.isFinite(today) ? today : 0,
      total: Number.isFinite(total) ? Math.max(total, today) : today,
      storage: "redis",
    };
  }

  const store = getLocalStore();
  const today = store.dailySets[dayKey]?.size ?? 0;
  return {
    today,
    total: Math.max(store.total, today),
    storage: "memory",
  };
}

async function recordVisit(
  dayKey: string,
  fingerprint: string
): Promise<{
  today: number;
  total: number;
  counted: boolean;
  storage: "redis" | "memory";
}> {
  const redis = getRedisConfig();
  const dayRedisKey = `${KEY_PREFIX}:day:${dayKey}`;
  const totalRedisKey = `${KEY_PREFIX}:total`;

  if (redis) {
    const addResults = await runRedisPipeline(redis, [
      ["SADD", dayRedisKey, fingerprint],
      ["EXPIRE", dayRedisKey, DAILY_SET_TTL_SECONDS],
    ]);

    const added = Number(addResults[0]?.result ?? 0) === 1;

    if (added) {
      const incrResults = await runRedisPipeline(redis, [
        ["INCR", totalRedisKey],
        ["SCARD", dayRedisKey],
      ]);
      const total = Number(incrResults[0]?.result ?? 1);
      const today = Number(incrResults[1]?.result ?? 1);
      return {
        today: Number.isFinite(today) ? today : 1,
        total: Number.isFinite(total) ? Math.max(total, today) : today,
        counted: true,
        storage: "redis",
      };
    }

    const current = await readCounts(dayKey);
    return { ...current, counted: false };
  }

  const store = getLocalStore();
  if (!store.dailySets[dayKey]) {
    store.dailySets[dayKey] = new Set<string>();
  }

  const isNewToday = !store.dailySets[dayKey].has(fingerprint);
  if (isNewToday) {
    store.dailySets[dayKey].add(fingerprint);
    store.total += 1;
  }

  const today = store.dailySets[dayKey].size;
  return {
    today,
    total: Math.max(store.total, today),
    counted: isNewToday,
    storage: "memory",
  };
}

export async function GET() {
  const dayKey = getTodayKeyIST();
  try {
    const data = await readCounts(dayKey);
    return NextResponse.json(
      { ...data, date: dayKey },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Failed to read visitor counts:", error);
    return NextResponse.json(
      { today: 0, total: 0, date: dayKey, storage: "error" },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}

export async function POST(request: NextRequest) {
  const dayKey = getTodayKeyIST();
  const userAgent = request.headers.get("user-agent") || "";

  try {
    if (BOT_PATTERN.test(userAgent)) {
      const current = await readCounts(dayKey);
      return NextResponse.json(
        { ...current, counted: false, date: dayKey },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }

    const fingerprint = buildVisitorFingerprint(request, dayKey);
    const result = await recordVisit(dayKey, fingerprint);
    return NextResponse.json(
      { ...result, date: dayKey },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Failed to record visit:", error);
    return NextResponse.json(
      { today: 0, total: 0, counted: false, date: dayKey, storage: "error" },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}
