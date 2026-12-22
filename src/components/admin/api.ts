type CacheEntry = { at: number; data: unknown };
const cache = new Map<string, CacheEntry>();
const inflight = new Map<string, Promise<unknown>>();
const TTL = 15_000;

/** Drops cached GET responses (called automatically after any change). */
export function clearAdminCache() {
  cache.clear();
}

/**
 * Fetch helper for the admin panel.
 * GET requests are de-duplicated and cached for 15 s, so moving between pages is instant;
 * any POST / PATCH / DELETE clears the cache so data is never stale after an edit.
 */
export async function adminFetch<T = Record<string, unknown>>(url: string, init?: RequestInit) {
  const method = (init?.method || "GET").toUpperCase();
  if (method !== "GET") {
    cache.clear();
    return request<T>(url, init);
  }
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < TTL) return hit.data as T;
  const pending = inflight.get(url);
  if (pending) return pending as Promise<T>;
  const p = request<T>(url, init)
    .then((data) => {
      cache.set(url, { at: Date.now(), data });
      return data;
    })
    .finally(() => inflight.delete(url));
  inflight.set(url, p);
  return p;
}

async function request<T>(url: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...(init?.headers || {}),
    },
  });
  const json = (await res.json().catch(() => ({}))) as T & { ok?: boolean; error?: string };
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || "Request failed");
  }
  return json as T;
}
