"use client";

import { useEffect, useRef } from "react";
import {
  chapterFocus,
  chapterLocalProgress,
  useSectionScroll,
} from "./chapterScroll";
import { useStaticScrollLayout } from "@/hooks/useStaticScrollLayout";

const chapters = [
  {
    id: "observation",
    label: "The observation",
    text: "Rise With Tech began with a simple observation: many great businesses were not being represented the way they deserved to be.",
  },
  {
    id: "pattern",
    label: "A recurring pattern",
    text: "Around six years ago, our founder noticed a recurring pattern across industries. Companies were doing meaningful work, serving real customers, and building strong businesses, yet their digital presence often told a very different story. Websites felt outdated, systems were difficult to manage, tools lacked the features businesses actually needed, and internal workflows were often held together by processes that were hard to understand, hard to scale, and even harder for non-technical teams to use effectively.",
  },
  {
    id: "gap",
    label: "The gap",
    text: "What stood out most was that the problem wasn't limited to one industry. Whether it was an education company, a retail business, a corporate organization, a travel brand, or a service-based firm, the challenge was often the same: businesses were becoming digital, but not in a way that truly reflected their value, ambition, or potential. That gap became the starting point.",
  },
  {
    id: "evolution",
    label: "Beyond websites",
    text: "What began as an individual effort to improve website design and digital representation quickly evolved into something much bigger. Instead of only creating better-looking websites, the focus expanded to building systems that actually helped businesses operate better: CMS platforms that were easier to manage, admin panels designed for real users, digital workflows that brought structure to operations, and tools that made everyday tasks simpler for both teams and customers.",
  },
  {
    id: "foundation",
    label: "The foundation",
    text: "Over time, the work moved beyond visual transformation and into solving deeper operational challenges. It became clear that businesses didn't just need a stronger online presence, they needed clearer systems, better digital architecture, more thoughtful user experiences, and technology that was practical enough for everyday use while still powerful enough to support growth. That belief shaped the foundation of Rise With Tech.",
  },
  {
    id: "registered",
    label: "A global brand",
    text: "In September 2025, Rise With Tech was officially registered as a company, turning years of independent problem-solving into a global technology brand with a larger mission: to provide businesses of every size, from startups and growing companies to established enterprises, with the technology, systems, and digital experiences they truly deserve.",
  },
  {
    id: "ai-era",
    label: "The era of AI",
    text: "Now, with the world entering the era of AI, Rise With Tech sees an even greater opportunity to make business technology faster to build, easier to manage, and more transparent than ever before. We believe AI is not just another trend in technology; it is a shift in how businesses can operate, create, automate, and scale. By combining modern development practices with AI-driven workflows, intelligent systems, and clearer operational visibility, we help companies move faster while staying in control of their processes, platforms, and growth.",
  },
  {
    id: "today",
    label: "Our purpose today",
    text: "Today, Rise With Tech serves businesses across industries with one clear purpose: to provide the ease, speed, transparency, and structure that modern companies need to thrive. Our goal is not only to deliver websites, software, or systems, but to build digital environments where businesses can work smarter, grow confidently, and adapt to the future with clarity.",
  },
  {
    id: "mission",
    label: "Still being written",
    text: "Our story is still being written, but the mission remains the same as it was in the beginning: to close the gap between what businesses are and how powerfully they can operate, appear, and grow in the digital world.",
  },
];

const CHAPTER_COUNT = chapters.length;

export default function AboutStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const staticLayout = useStaticScrollLayout();
  const progress = useSectionScroll(sectionRef, staticLayout);

  useEffect(() => {
    if (!progressBarRef.current) return;
    progressBarRef.current.style.transform = `scaleX(${staticLayout ? 1 : progress})`;
  }, [progress, staticLayout]);

  const focuses = chapters.map((_, index) =>
    staticLayout ? 1 : chapterFocus(progress, index, CHAPTER_COUNT),
  );
  const dominantChapter = focuses.indexOf(Math.max(...focuses));
  const activeChapter = chapters[dominantChapter];
  const local = chapterLocalProgress(progress, dominantChapter, CHAPTER_COUNT);

  return (
    <section
      ref={sectionRef}
      className="about-story-section"
      aria-labelledby="about-story-heading"
    >
      <div className="about-story-sticky">
        <div className="about-story-progress-track" aria-hidden>
          <span ref={progressBarRef} className="about-story-progress-fill" />
        </div>

        <div className="about-story-inner relative z-[1] mx-auto flex w-full max-w-[900px] flex-col px-5 md:px-8 lg:px-12">
          <header className="about-story-header mb-8 text-center md:mb-10">
            <p className="about-story-eyebrow mb-3 text-[11px] font-semibold tracking-[0.16em] text-black/40 uppercase">
              How it started
            </p>
            <h2
              id="about-story-heading"
              className="about-story-title text-[clamp(2.4rem,5.5vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.03em] text-[var(--accent)]"
            >
              Our Story
            </h2>
            <p className="about-story-lede mx-auto mt-4 max-w-[34rem] text-[clamp(0.95rem,1.4vw,1.05rem)] leading-relaxed text-black/50">
              From one observation to a mission that still guides every project
              we take on.
            </p>
          </header>

          <div className="about-story-rail" aria-hidden>
            <span className="about-story-rail-label is-active">
              {activeChapter.label}
            </span>
            <span className="about-story-rail-count">
              {String(dominantChapter + 1).padStart(2, "0")} /{" "}
              {String(CHAPTER_COUNT).padStart(2, "0")}
            </span>
          </div>

          <div className="about-story-stage relative w-full min-w-0">
            {staticLayout ? (
              chapters.map((chapter) => (
                <article key={chapter.id} className="about-story-chapter is-static">
                  <div className="about-story-chapter-panel">
                    <p className="about-story-chapter-label">{chapter.label}</p>
                    <p className="about-story-chapter-text">{chapter.text}</p>
                  </div>
                </article>
              ))
            ) : (
              <article
                key={activeChapter.id}
                className="about-story-chapter is-active"
                style={{
                  opacity: focuses[dominantChapter],
                  transform: `translate3d(0, ${(1 - focuses[dominantChapter]) * 12}px, 0)`,
                }}
              >
                <div
                  className="about-story-chapter-panel"
                  style={{
                    borderColor: `rgba(255, 97, 73, ${0.18 + local * 0.3})`,
                  }}
                >
                  <p className="about-story-chapter-label">{activeChapter.label}</p>
                  <p className="about-story-chapter-text">{activeChapter.text}</p>
                </div>
              </article>
            )}
          </div>

          {!staticLayout && progress < 0.03 ? (
            <p className="about-story-scroll-hint" aria-hidden>
              Scroll to read our story
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
