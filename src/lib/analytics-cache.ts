const cache = new Map<string, { at: number; value: unknown }>();

export function cached<T>(key: string, ttlMs: number, loader: () => Promise<T>) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return Promise.resolve(hit.value as T);
  return loader().then((value) => {
    cache.set(key, { at: Date.now(), value });
    return value;
  });
}
