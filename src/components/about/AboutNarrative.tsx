"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useStaticScrollLayout } from "@/hooks/useStaticScrollLayout";

const chapters = [
  {
    index: "01",
    label: "Global reach",
    text: "Rise With Tech works with businesses across the globe to build scalable, high-performance digital products and experiences. From websites and custom software to AI automation, branding, digital marketing, and enterprise technology, we help organizations create the digital foundations they need to grow, adapt, and lead.",
  },
  {
    index: "02",
    label: "Our philosophy",
    text: "Our philosophy is simple: we build for what businesses need next, not just what they ask for today. We don't wait for the world to perfectly define every challenge before taking action. Instead, we use technology to simplify complexity, unlock new opportunities, and make advanced digital capabilities more accessible to modern businesses.",
  },
  {
    index: "03",
    label: "What drives us",
    text: "At our core, Rise With Tech is built on forward thinking, practical execution, and a commitment to creating technology that delivers real business impact. Whether it's launching a digital platform, streamlining operations through automation, or shaping a stronger online presence, we bring together the strategy, creativity, and technical expertise needed to move businesses forward.",
  },
];

const CHAPTER_COUNT = chapters.length;

function smootherstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function lerpColor(progress: number) {
  const eased = smootherstep(clamp(progress, 0, 1));
  const dim = 168;
  const bright = 252;
  const value = dim + (bright - dim) * eased;
  return `rgb(${value}, ${value}, ${value})`;
}

/** 0→1 progress within a chapter's dedicated scroll slice */
function chapterLocalProgress(globalProgress: number, index: number) {
  const slice = 1 / CHAPTER_COUNT;
  return clamp((globalProgress - index * slice) / slice, 0, 1);
}

/** Visibility for chapter crossfade at slice boundaries */
function chapterFocus(globalProgress: number, index: number) {
  const local = chapterLocalProgress(globalProgress, index);
  const fadeIn = smootherstep(local / 0.14);
  const fadeOut =
    index === CHAPTER_COUNT - 1
      ? 1
      : smootherstep((1 - local) / 0.14);

  return clamp(fadeIn * fadeOut, 0, 1);
}

/** Word reveal progress within the active chapter slice */
function chapterReadProgress(globalProgress: number, index: number) {
  const local = chapterLocalProgress(globalProgress, index);
  const readStart = 0.1;
  const readEnd = 0.92;
  return clamp((local - readStart) / (readEnd - readStart), 0, 1);
}

function NarrativeWord({
  word,
  wordIndex,
  readProgress,
  totalWords,
  isActive,
}: {
  word: string;
  wordIndex: number;
  readProgress: number;
  totalWords: number;
  isActive: boolean;
}) {
  if (!isActive) {
    return (
      <span className="about-narrative-word" style={{ color: "rgb(168, 168, 168)" }}>
        {word}
      </span>
    );
  }

  const spread = 1.6;
  const revealHead = readProgress * (totalWords + spread);
  const wordProgress = (revealHead - wordIndex) / spread;

  return (
    <span
      className="about-narrative-word"
      style={{ color: lerpColor(wordProgress) }}
    >
      {word}
    </span>
  );
}

function NarrativeVisual({
  progress,
  activeChapter,
}: {
  progress: number;
  activeChapter: number;
}) {
  const focuses = chapters.map((_, index) => chapterFocus(progress, index));

  return (
    <div className="about-narrative-visual" aria-hidden>
      <div
        className="about-narrative-visual-layer"
        style={{
          opacity: activeChapter === 0 ? focuses[0] : 0,
          transform: `scale(${0.94 + focuses[0] * 0.06})`,
        }}
      >
        <svg viewBox="0 0 240 240" className="h-full w-full">
          <circle cx="120" cy="120" r="88" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.18" />
          <ellipse cx="120" cy="120" rx="88" ry="34" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <ellipse cx="120" cy="120" rx="34" ry="88" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <circle cx="120" cy="120" r="5" fill="currentColor" opacity="0.9" />
          {[
            [176, 96],
            [64, 132],
            [148, 168],
            [92, 72],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="var(--accent)" opacity="0.85" />
          ))}
        </svg>
      </div>

      <div
        className="about-narrative-visual-layer"
        style={{
          opacity: activeChapter === 1 ? focuses[1] : 0,
          transform: `translateX(${(1 - focuses[1]) * -12}px)`,
        }}
      >
        <svg viewBox="0 0 240 240" className="h-full w-full">
          <path d="M36 164 C 72 132, 108 108, 204 76" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
          {[0, 1, 2].map((step) => (
            <g key={step} transform={`translate(${68 + step * 52}, ${148 - step * 34})`}>
              <rect x="0" y="0" width="44" height="44" rx="12" fill="none" stroke="currentColor" strokeWidth="1" opacity={0.2 + step * 0.12} />
              <path d="M18 22 L28 22 L28 12" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </div>

      <div
        className="about-narrative-visual-layer"
        style={{
          opacity: activeChapter === 2 ? focuses[2] : 0,
          transform: `scale(${0.92 + focuses[2] * 0.08})`,
        }}
      >
        <svg viewBox="0 0 240 240" className="h-full w-full">
          <polygon points="120,44 188,164 52,164" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <circle cx="120" cy="118" r="54" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
          <circle cx="120" cy="118" r="22" fill="var(--accent)" opacity="0.9" />
          <circle cx="120" cy="118" r="8" fill="#ffffff" opacity="0.95" />
        </svg>
      </div>

      <div className="about-narrative-visual-index">
        {chapters[activeChapter]?.index}
      </div>
    </div>
  );
}

export default function AboutNarrative() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const staticLayout = useStaticScrollLayout();

  const updateProgress = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const viewport = window.innerHeight;
    const scrollable = Math.max(section.offsetHeight - viewport, 1);
    const scrolled = clamp(window.scrollY - section.offsetTop, 0, scrollable);
    setProgress(scrolled / scrollable);
  }, []);

  useEffect(() => {
    if (staticLayout) {
      setProgress(1);
      return;
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [staticLayout, updateProgress]);

  const focuses = chapters.map((_, index) =>
    staticLayout ? 1 : chapterFocus(progress, index),
  );

  const dominantChapter = focuses.indexOf(Math.max(...focuses));

  return (
    <section
      ref={sectionRef}
      className="about-narrative-section"
      aria-labelledby="about-narrative-heading"
    >
      <div className="about-narrative-sticky">
        <div className="about-narrative-progress-track" aria-hidden>
          <span
            className="about-narrative-progress-fill"
            style={{ transform: `scaleX(${staticLayout ? 1 : progress})` }}
          />
        </div>

        <div className="about-narrative-inner mx-auto w-full max-w-[1680px] px-5 md:px-8 lg:px-10">
          <div className="about-narrative-layout">
            <div className="about-narrative-content">
              <div className="about-narrative-intro">
                <p className="text-[13px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase md:text-[14px]">
                  About Rise With Tech
                </p>
                <h2 id="about-narrative-heading" className="sr-only">
                  About Rise With Tech
                </h2>
              </div>

              <div className="about-narrative-rail" aria-hidden>
                {chapters.map((chapter, index) => {
                  const local = chapterLocalProgress(progress, index);
                  const isActive = dominantChapter === index;

                  return (
                    <div
                      key={chapter.index}
                      className={`about-narrative-rail-step${isActive ? " is-active" : ""}`}
                    >
                      <span
                        className="about-narrative-rail-dot"
                        style={{
                          transform: `scale(${0.75 + (isActive ? local : 0) * 0.25})`,
                        }}
                      />
                      <span className="about-narrative-rail-label">{chapter.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="about-narrative-card">
                <div className="about-narrative-card-grid">
                  <div className="about-narrative-stage">
                    {staticLayout
                      ? chapters.map((chapter) => (
                          <article
                            key={chapter.index}
                            className="about-narrative-chapter is-static"
                          >
                            <span className="about-narrative-chapter-index">
                              {chapter.index}
                            </span>
                            <p className="about-narrative-chapter-text">{chapter.text}</p>
                          </article>
                        ))
                      : chapters.map((chapter, index) => {
                          const focus = chapterFocus(progress, index);
                          const words = chapter.text.split(" ");
                          const isActive = dominantChapter === index;
                          const readProgress = chapterReadProgress(progress, index);

                          return (
                            <article
                              key={chapter.index}
                              className={`about-narrative-chapter${isActive ? " is-active" : ""}`}
                              style={{
                                opacity: focus,
                                filter: `blur(${(1 - focus) * 5}px)`,
                                transform: `translate3d(0, ${(1 - focus) * 16}px, 0)`,
                                zIndex: isActive ? 2 : 1,
                              }}
                              aria-hidden={focus < 0.08}
                            >
                              <span className="about-narrative-chapter-index">
                                {chapter.index}
                              </span>
                              <p className="about-narrative-chapter-text">
                                {words.map((word, wordIndex) => (
                                  <NarrativeWord
                                    key={`${chapter.index}-${wordIndex}`}
                                    word={word}
                                    wordIndex={wordIndex}
                                    readProgress={readProgress}
                                    totalWords={words.length}
                                    isActive={isActive}
                                  />
                                ))}
                              </p>
                            </article>
                          );
                        })}
                  </div>

                  {!staticLayout ? (
                    <NarrativeVisual
                      progress={progress}
                      activeChapter={dominantChapter}
                    />
                  ) : null}
                </div>
              </div>

              {!staticLayout && progress < 0.04 ? (
                <div className="about-narrative-scroll-hint" aria-hidden>
                  <span>Scroll to continue</span>
                  <span className="about-narrative-scroll-chevron">↓</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
