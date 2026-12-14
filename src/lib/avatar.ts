/** Returns a cleaned photo URL, "" to clear, or null when invalid. */
export function cleanAvatarUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return "";
  if (v.length > 1000) return null;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.toString();
  } catch {
    return null;
  }
}
