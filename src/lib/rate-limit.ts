const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 4;
const hits = new Map<string, number[]>();

/**
 * Per-instance limiter. On serverless hosting each instance counts separately, so this
 * slows abuse down rather than preventing it. Move it to a shared store if that matters.
 */
export function allow(key: string, now = Date.now()) {
  for (const [k, times] of hits) {
    if (now - (times.at(-1) ?? 0) > WINDOW_MS) hits.delete(k);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return false;
  hits.set(key, [...recent, now]);
  return true;
}
