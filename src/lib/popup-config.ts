export const POPUP_CONFIG = {
  submittedKey: "rwt-lead-submitted",
  closedKey: "rwt-popup-closed",
  sessionKey: "rwt-popup-session",
  submittedDays: 90,
  closedDays: 7,
  minWaitMs: 10_000,
  homeWaitMs: 27_000,
  pricingWaitMs: 15_000,
  scrollCore: 0.55,
  scrollBlog: 0.75,
  pricingHoverMs: 3_000,
} as const;

export function pageKind(path: string) {
  if (path === "/contact" || path.startsWith("/contact/")) return "blocked";
  if (path.startsWith("/admin") || path.startsWith("/p/") || path.startsWith("/i/")) return "blocked";
  if (/privacy|terms|legal/.test(path)) return "legal";
  if (path === "/blog" || path.startsWith("/blog/")) return "blog";
  if (path === "/plans" || path.startsWith("/plans/")) return "pricing";
  if (path === "/" || path === "/services" || path.startsWith("/services/")) return "core";
  if (
    path === "/web-development-company-in-delhi" ||
    path === "/seo-company-in-delhi" ||
    path === "/software-development-company-in-delhi"
  ) {
    return "core";
  }
  return "other";
}
