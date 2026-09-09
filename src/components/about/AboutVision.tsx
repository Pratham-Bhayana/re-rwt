"use client";

import { useRef } from "react";
import { useStaticScrollLayout } from "@/hooks/useStaticScrollLayout";
import {
  chapterFocus,
  chapterLocalProgress,
  chapterReadProgress,
  clamp,
  smootherstep,
  useSectionScroll,
} from "./chapterScroll";

const chapters = [
  {
    index: "01",
    label: "Useful technology",
    text: "We envision a world where businesses in every industry have access to technology that is not only advanced, but truly useful — technology that solves problems, creates clarity, improves processes, and makes growth more achievable.",
  },
  {
    index: "02",
    label: "Structured growth",
    text: "Our vision is to help businesses move toward a more structured, efficient, and future-ready way of operating through digital transformation, intelligent systems, strong design foundations, and scalable technology architecture. By making powerful digital tools more accessible and practical, we aim to remove complexity from the way businesses work and replace it with systems that bring speed, consistency, professionalism, and long-term value.",
  },
  {
    index: "03",
    label: "Lasting frameworks",
    text: "At Rise With Tech, we are building more than digital products. We are building the frameworks, systems, and experiences that help businesses evolve with confidence and perform at a higher level in an increasingly digital world.",
  },
];

const CHAPTER_COUNT = chapters.length;

function visionWordStyle(wordProgress: number) {
  const eased = smootherstep(clamp(wordProgress, 0, 1));
  const blur = (1 - eased) * 10;
  const opacity = 0.18 + eased * 0.82;
  const value = Math.round(118 + (248 - 118) * eased);

  return {
    color: `rgb(${value}, ${value}, ${value})`,
    filter: `blur(${blur.toFixed(2)}px)`,
    opacity: opacity.toFixed(3),
  };
}

function VisionWord({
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
      <span
        className="about-vision-word"
        style={{
          color: "rgb(120, 120, 120)",
          filter: "blur(10px)",
          opacity: 0.14,
        }}
      >
        {word}
      </span>
    );
  }

  const spread = 1.6;
  const revealHead = readProgress * (totalWords + spread);
  const wordProgress = (revealHead - wordIndex) / spread;

  return (
    <span className="about-vision-word" style={visionWordStyle(wordProgress)}>
      {word}
    </span>
  );
}

export default function AboutVision() {
  const sectionRef = useRef<HTMLElement>(null);
  const staticLayout = useStaticScrollLayout();
  const progress = useSectionScroll(sectionRef, staticLayout);

  const focuses = chapters.map((_, index) =>
    staticLayout ? 1 : chapterFocus(progress, index, CHAPTER_COUNT),
  );
  const dominantChapter = focuses.indexOf(Math.max(...focuses));

  return (
    <section
      ref={sectionRef}
      className="about-vision-section"
      aria-labelledby="about-vision-heading"
    >
      <div className="about-vision-sticky">
        <div className="about-vision-noise" aria-hidden />

        <div className="about-vision-inner mx-auto w-full max-w-[1680px] px-5 md:px-8 lg:px-10">
          <header className="about-vision-header">
            <p className="about-vision-eyebrow">Where we&apos;re headed</p>
            <h2 id="about-vision-heading" className="about-vision-title">
              <span className="about-vision-title-line">Our</span>
              <span className="about-vision-title-line about-vision-title-line--accent">
                Vision
              </span>
            </h2>
          </header>

          <div className="about-vision-layout">
            <aside className="about-vision-spine" aria-hidden>
              <div className="about-vision-spine-track">
                <span
                  className="about-vision-spine-fill"
                  style={{ transform: `scaleY(${staticLayout ? 1 : progress})` }}
                />
              </div>
              <div className="about-vision-spine-steps">
                {chapters.map((chapter, index) => {
                  const isActive = dominantChapter === index;
                  const local = chapterLocalProgress(progress, index, CHAPTER_COUNT);

                  return (
                    <div
                      key={chapter.index}
                      className={`about-vision-spine-step${isActive ? " is-active" : ""}`}
                    >
                      <span className="about-vision-spine-node" />
                      <span className="about-vision-spine-index">{chapter.index}</span>
                      <span
                        className="about-vision-spine-label"
                        style={{ opacity: 0.35 + local * 0.65 }}
                      >
                        {chapter.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </aside>

            <div className="about-vision-stage-wrap">
              <div className="about-vision-stage">
                {staticLayout
                  ? chapters.map((chapter) => (
                      <article
                        key={chapter.index}
                        className="about-vision-chapter is-static"
                      >
                        <span className="about-vision-chapter-index">{chapter.index}</span>
                        <p className="about-vision-chapter-text">{chapter.text}</p>
                      </article>
                    ))
                  : chapters.map((chapter, index) => {
                      const focus = chapterFocus(progress, index, CHAPTER_COUNT);
                      const words = chapter.text.split(" ");
                      const isActive = dominantChapter === index;
                      const readProgress = chapterReadProgress(
                        progress,
                        index,
                        CHAPTER_COUNT,
                      );
                      const local = chapterLocalProgress(progress, index, CHAPTER_COUNT);

                      return (
                        <article
                          key={chapter.index}
                          className={`about-vision-chapter${isActive ? " is-active" : ""}`}
                          style={{
                            opacity: focus,
                            clipPath: `inset(0 ${(1 - focus) * 8}% 0 0)`,
                            transform: `translate3d(${(1 - focus) * -32}px, 0, 0)`,
                            zIndex: isActive ? 2 : 1,
                          }}
                          aria-hidden={focus < 0.08}
                        >
                          <div
                            className="about-vision-chapter-panel"
                            style={{
                              boxShadow: isActive
                                ? `inset 3px 0 0 rgba(255, 97, 73, ${0.35 + local * 0.65})`
                                : "inset 3px 0 0 rgba(255, 255, 255, 0.06)",
                            }}
                          >
                            <span className="about-vision-chapter-index">{chapter.index}</span>
                            <p className="about-vision-chapter-text">
                              {words.map((word, wordIndex) => (
                                <VisionWord
                                  key={`${chapter.index}-${wordIndex}`}
                                  word={word}
                                  wordIndex={wordIndex}
                                  readProgress={readProgress}
                                  totalWords={words.length}
                                  isActive={isActive}
                                />
                              ))}
                            </p>
                          </div>
                        </article>
                      );
                    })}
              </div>

              <div className="about-vision-watermark" aria-hidden>
                {chapters[dominantChapter]?.index}
              </div>
            </div>
          </div>

          {!staticLayout && progress < 0.04 ? (
            <p className="about-vision-scroll-hint" aria-hidden>
              Scroll to explore our vision
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
