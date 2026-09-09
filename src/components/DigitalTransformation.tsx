"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSectionReveal } from "@/hooks/useSectionReveal";

const heading = "Why Digital Transformation Matters";
const bodyText =
  "Digital transformation is no longer optional—it's the foundation of sustainable business growth, operational efficiency, and long-term success.";

const quoteText =
  "The businesses that embrace change today will define the market tomorrow. Digital transformation is the bridge between where you are and where your business can be.";

const bodyWords = bodyText.split(" ");
const headingWords = heading.split(" ");

function smootherstep(t: number) {
  const clamped = Math.min(Math.max(t, 0), 1);
  return clamped * clamped * clamped * (clamped * (clamped * 6 - 15) + 10);
}

function lerpColor(progress: number) {
  const eased = smootherstep(progress);
  // Gray → white on black background
  const gray = 110;
  const white = 255;
  const value = gray + (white - gray) * eased;
  return `rgb(${value}, ${value}, ${value})`;
}

function wordReveal(progress: number) {
  const eased = smootherstep(Math.min(Math.max(progress, 0), 1));
  return {
    color: lerpColor(eased),
    filter: `blur(${((1 - eased) * 12).toFixed(2)}px)`,
    opacity: 0.28 + eased * 0.72,
    transform: `translate3d(0, ${((1 - eased) * 10).toFixed(2)}px, 0)`,
  };
}

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: number;
}) {
  const spread = 2.8;
  const revealHead = progress * (total + spread);
  const wordProgress = (revealHead - index) / spread;

  return (
    <span className="scroll-reveal-word" style={wordReveal(wordProgress)}>
      {word}
    </span>
  );
}

export default function DigitalTransformation() {
  const { ref: sectionRef, revealed } = useSectionReveal();
  const textRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const targetProgress = useRef(0);
  const [progress, setProgress] = useState(0);
  const [headingRevealed, setHeadingRevealed] = useState(false);

  const updateTargetProgress = useCallback(() => {
    const text = textRef.current;
    if (!text) return;

    const rect = text.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const start = viewportHeight * 0.88;
    const end = viewportHeight * 0.12;
    const raw = (start - rect.top) / (start - end);

    targetProgress.current = Math.min(Math.max(raw, 0), 1);
  }, []);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHeadingRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHeadingRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.55, rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    let frame = 0;
    let current = 0;

    const animate = () => {
      const target = targetProgress.current;
      current += (target - current) * 0.1;

      if (Math.abs(target - current) < 0.0008) {
        current = target;
      }

      setProgress(current);
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    const onScroll = () => updateTargetProgress();

    updateTargetProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateTargetProgress]);

  return (
    <section
      ref={sectionRef}
      className="scroll-reveal-section"
      aria-labelledby="digital-transformation-heading"
    >
      <div
        className={`scroll-reveal-panel relative overflow-hidden mobile-reveal${revealed ? " mobile-reveal--visible" : ""}`}
      >
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-[clamp(1.25rem,5vw,4rem)] py-[clamp(3rem,7vw,5rem)]">
          <div className="mt-[1%] flex justify-center pl-[1%]">
            <div
              ref={headingRef}
              className={`dt-heading-pill${headingRevealed ? " is-revealed" : ""}`}
            >
              <span className="dt-heading-pill-glow" aria-hidden="true" />
              <h2
                id="digital-transformation-heading"
                className="dt-heading-label"
              >
                {headingWords.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="dt-heading-word"
                    style={{ animationDelay: `${80 + index * 70}ms` }}
                  >
                    {word}
                    {index < headingWords.length - 1 ? "\u00A0" : ""}
                  </span>
                ))}
              </h2>
            </div>
          </div>

          <div className="mt-[clamp(2rem,5vw,3.5rem)] grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
            <p
              ref={textRef}
              className="scroll-reveal-text lg:col-span-7 w-full max-w-[42rem] text-left text-[clamp(1.375rem,2.35vw,2.625rem)] leading-[1.22] font-medium tracking-[-0.03em] lg:ml-[clamp(0.5rem,3vw,3rem)] lg:max-w-[48rem]"
            >
              {bodyWords.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <ScrollWord
                    word={word}
                    index={index}
                    total={bodyWords.length}
                    progress={progress}
                  />
                  {index < bodyWords.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            <blockquote className="lg:col-span-5 flex flex-col justify-end">
              <p className="mt-[10%] ml-auto max-w-[22rem] text-right text-[clamp(0.9375rem,1.5vw,1.125rem)] leading-[1.65] font-normal tracking-[0.01em] text-[#9a9a9a] italic sm:max-w-[26rem] lg:mr-[clamp(0.5rem,3vw,3rem)]">
                &ldquo;{quoteText}&rdquo;
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
