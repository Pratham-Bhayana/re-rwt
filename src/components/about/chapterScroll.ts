import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

export function smootherstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function chapterLocalProgress(
  globalProgress: number,
  index: number,
  chapterCount: number,
) {
  const slice = 1 / chapterCount;
  return clamp((globalProgress - index * slice) / slice, 0, 1);
}

export function chapterFocus(
  globalProgress: number,
  index: number,
  chapterCount: number,
) {
  const local = chapterLocalProgress(globalProgress, index, chapterCount);

  if (local <= 0) {
    return index === 0 && globalProgress <= 0 ? 1 : 0;
  }

  if (local >= 1) {
    return index === chapterCount - 1 ? 1 : 0;
  }

  const fadeIn = smootherstep(local / 0.12);
  const fadeOut =
    index === chapterCount - 1
      ? 1
      : smootherstep((1 - local) / 0.12);

  return clamp(fadeIn * fadeOut, 0, 1);
}

export function chapterReadProgress(
  globalProgress: number,
  index: number,
  chapterCount: number,
) {
  const local = chapterLocalProgress(globalProgress, index, chapterCount);
  const readStart = 0.1;
  const readEnd = 0.92;
  return clamp((local - readStart) / (readEnd - readStart), 0, 1);
}

export function useSectionScroll(
  sectionRef: RefObject<HTMLElement | null>,
  reducedMotion: boolean,
) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const latestProgressRef = useRef(0);

  const measureProgress = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return 0;

    const viewport = window.innerHeight;
    const scrollable = Math.max(section.offsetHeight - viewport, 1);
    const scrolled = clamp(window.scrollY - section.offsetTop, 0, scrollable);
    return scrolled / scrollable;
  }, [sectionRef]);

  const commitProgress = useCallback(() => {
    const next = measureProgress();
    if (Math.abs(next - latestProgressRef.current) < 0.001) return;
    latestProgressRef.current = next;
    setProgress(next);
  }, [measureProgress]);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      commitProgress();
    });
  }, [commitProgress]);

  useEffect(() => {
    if (reducedMotion) {
      latestProgressRef.current = 1;
      setProgress(1);
      return;
    }

    commitProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [reducedMotion, commitProgress, scheduleUpdate]);

  return progress;
}
