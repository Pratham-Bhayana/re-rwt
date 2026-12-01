"use client";

import { useEffect } from "react";
import { getGsapAsync } from "../gsap";

/**
 * One per page. Fades up every [data-reveal] element as it enters, and draws the strokes of
 * any [data-draw] svg inside it. Content is always in the HTML; this only animates it.
 */
export default function Reveal() {
  useEffect(() => {
    let cancelled = false;
    let revertMm: (() => void) | undefined;

    getGsapAsync().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const line = window.innerHeight * 0.88;
        const els = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((el) => el.getBoundingClientRect().top > line);
        gsap.set(els, { autoAlpha: 0, y: 28 });
        const batch = ScrollTrigger.batch(els, {
          start: "top 88%",
          once: true,
          onEnter: (group) => {
            gsap.to(group, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, overwrite: true });
            group.forEach((g) => {
              const paths = (g as HTMLElement).querySelectorAll("[data-draw] path");
              if (paths.length)
                gsap.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", stagger: 0.08, delay: 0.15 });
            });
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-scrub-line]").forEach((scrubLine) => {
          gsap.fromTo(
            scrubLine,
            { scaleY: 0, scaleX: 1 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: scrubLine.parentElement, start: "top 70%", end: "bottom 60%", scrub: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-scrub-x]").forEach((scrubLine) => {
          gsap.fromTo(
            scrubLine,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: scrubLine.parentElement, start: "top 80%", end: "bottom 55%", scrub: true },
            },
          );
        });

        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        return () => batch.forEach((b) => b.kill());
      });
      revertMm = () => mm.revert();
    });

    return () => {
      cancelled = true;
      revertMm?.();
    };
  }, []);

  return null;
}
