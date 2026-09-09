"use client";

import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "./useIsMobile";

type SectionRevealOptions = {
  desktopThreshold?: number;
  desktopRootMargin?: string;
  mobileThreshold?: number;
  mobileRootMargin?: string;
};

export function useSectionReveal({
  desktopThreshold = 0.2,
  desktopRootMargin = "0px 0px -6% 0px",
  mobileThreshold = 0.05,
  mobileRootMargin = "0px 0px 0px 0px",
}: SectionRevealOptions = {}) {
  const ref = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || isMobile) {
      setRevealed(true);
      return;
    }

    const markRevealed = () => setRevealed(true);

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
      markRevealed();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markRevealed();
          observer.disconnect();
        }
      },
      { threshold: desktopThreshold, rootMargin: desktopRootMargin },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [
    isMobile,
    desktopThreshold,
    desktopRootMargin,
    mobileThreshold,
    mobileRootMargin,
  ]);

  return { ref, revealed, isMobile };
}

export function mobileRevealClass(revealed: boolean) {
  return ["mobile-reveal", revealed ? "mobile-reveal--visible" : ""]
    .filter(Boolean)
    .join(" ");
}
