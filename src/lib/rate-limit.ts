import { getCacheClient } from "@/lib/cache";

const WINDOW_SECONDS = 60;
const localHits = new Map<string, number>();

export const SESSION_ID_PATTERN = /^[A-Za-z0-9-]{8,64}$/;

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

// shortcut: get+set is not atomic, so bursts can slightly exceed the limit; use Redis INCR if that matters.
export async function isRateLimited(scope: string, request: Request, limitPerMinute: number) {
  const key = `rl:${scope}:${getClientIp(request)}:${Math.floor(Date.now() / 1000 / WINDOW_SECONDS)}`;
  const cache = getCacheClient();
  if (cache) {
    try {
      const count = Number((await cache.get(key)) ?? 0) + 1;
      await cache.set(key, String(count), WINDOW_SECONDS);
      return count > limitPerMinute;
    } catch {
      // Fall through to per-process counter.
    }
  }
  if (localHits.size > 10_000) localHits.clear();
  const count = (localHits.get(key) ?? 0) + 1;
  localHits.set(key, count);
  return count > limitPerMinute;
}
