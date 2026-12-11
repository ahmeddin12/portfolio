const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// In memory: each server instance keeps its own counts, and they reset on
// restart or redeploy. Good enough to stop casual spam on a portfolio.
const hits = new Map<string, number[]>();

/**
 * Records an attempt for `key` (an IP address) and returns false once it has
 * made more than MAX_PER_WINDOW attempts in the last hour.
 */
export function checkRateLimit(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const allowed = recent.length < MAX_PER_WINDOW;
  if (allowed) recent.push(now);
  hits.set(key, recent);

  // Drop stale keys so the map can't grow without bound.
  if (hits.size > 1000) {
    for (const [ip, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(ip);
    }
  }
  return allowed;
}
