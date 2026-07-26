import { NextRequest, NextResponse } from "next/server";

type Entry = { count: number; resetAt: number };
const requests = new Map<string, Entry>();

/** Process-local limiter. For multi-region Vercel deployments, replace with Vercel KV/Upstash. */
export function rateLimit(request: NextRequest, scope: string, limit = 120, windowMs = 60_000) {
  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const key = `${scope}:${ip}`;
  const entry = requests.get(key);
  const current = !entry || entry.resetAt <= now ? { count: 0, resetAt: now + windowMs } : entry;
  current.count += 1;
  requests.set(key, current);
  if (requests.size > 10_000) for (const [storedKey, value] of requests) if (value.resetAt <= now) requests.delete(storedKey);
  if (current.count <= limit) return null;
  return NextResponse.json({ error: { code: "RATE_LIMITED", message: "Çok fazla istek gönderildi." } }, { status: 429, headers: { "Retry-After": String(Math.ceil((current.resetAt - now) / 1000)) } });
}
