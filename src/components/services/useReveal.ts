"use client";

import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

type RevealOptions = {
  threshold?: number;
  rootMargin?: string;
};

export function useReveal({
  threshold = 0.15,
  rootMargin = "0px 0px -6% 0px",
}: RevealOptions = {}) {
  const ref = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || isMobile) {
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
      { threshold, rootMargin },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isMobile, rootMargin, threshold]);

  return { ref, revealed, isMobile };
}

export function revealMotionClass(revealed: boolean, delayMs = 0) {
  return [
    "services-motion",
    revealed ? "services-motion--revealed" : "",
    delayMs ? `services-motion--delay-${delayMs}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}
