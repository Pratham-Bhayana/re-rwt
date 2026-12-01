"use client";

import type { gsap as GsapNS } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

type GsapBundle = {
  gsap: typeof GsapNS;
  ScrollTrigger: typeof ScrollTriggerType;
};

let cache: GsapBundle | null = null;
let loading: Promise<GsapBundle> | null = null;

/** Dynamically load GSAP on the client only (avoids Turbopack `require is not defined` on SSR). */
export function getGsapAsync(): Promise<GsapBundle> {
  if (cache) return Promise.resolve(cache);
  if (typeof window === "undefined") {
    return Promise.reject(new Error("GSAP is client-only"));
  }
  if (!loading) {
    loading = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapMod, stMod]) => {
      const gsap = gsapMod.gsap;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      cache = { gsap, ScrollTrigger };
      if (process.env.NODE_ENV !== "production") {
        (window as unknown as { __lp: unknown }).__lp = cache;
      }
      return cache;
    });
  }
  return loading;
}

/** Sync accessor after `getGsapAsync()` has resolved (e.g. inside the same effect callback). */
export function getGsap(): GsapBundle {
  if (!cache) {
    throw new Error("GSAP not ready — await getGsapAsync() first");
  }
  return cache;
}
