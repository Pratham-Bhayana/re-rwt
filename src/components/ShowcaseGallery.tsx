"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { useSectionReveal } from "@/hooks/useSectionReveal";

type ShowcaseCard = {
  src: string;
  height: number;
};

type ShowcaseColumn = {
  scrollDuration: number;
  scrollDelay: number;
  cards: ShowcaseCard[];
};

const INTRO_MS = 5200;
const SCROLL_MS = 11500;
const CYCLE_MS = INTRO_MS + SCROLL_MS;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function smootherstep(value: number) {
  const t = clamp(value, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function getRevealProgress(sectionTop: number, viewportHeight: number) {
  const start = viewportHeight * 0.96;
  const end = viewportHeight * 0.22;
  return smootherstep((start - sectionTop) / (start - end));
}

const showcaseColumns: ShowcaseColumn[] = [
  {
    scrollDuration: 5.5,
    scrollDelay: 0,
    cards: [
      { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80", height: 220 },
      { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80", height: 280 },
      { src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80", height: 200 },
      { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80", height: 260 },
      { src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80", height: 240 },
    ],
  },
  {
    scrollDuration: 4.8,
    scrollDelay: -0.4,
    cards: [
      { src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80", height: 260 },
      { src: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80", height: 210 },
      { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80", height: 300 },
      { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80", height: 230 },
      { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80", height: 270 },
    ],
  },
  {
    scrollDuration: 6,
    scrollDelay: -0.8,
    cards: [
      { src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80", height: 240 },
      { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80", height: 270 },
      { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80", height: 200 },
      { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80", height: 290 },
      { src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80", height: 210 },
    ],
  },
  {
    scrollDuration: 5.2,
    scrollDelay: -0.2,
    cards: [
      { src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80", height: 210 },
      { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80", height: 280 },
      { src: "https://images.unsplash.com/photo-1556767547-740d7b3b0e42?w=600&q=80", height: 250 },
      { src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80", height: 220 },
      { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80", height: 200 },
    ],
  },
  {
    scrollDuration: 5,
    scrollDelay: -0.6,
    cards: [
      { src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80", height: 270 },
      { src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80", height: 200 },
      { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80", height: 300 },
      { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80", height: 240 },
      { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80", height: 280 },
    ],
  },
];

function MarqueeColumn({
  column,
  isScrolling,
  cycleKey,
}: {
  column: ShowcaseColumn;
  isScrolling: boolean;
  cycleKey: number;
}) {
  const loop = [...column.cards, ...column.cards];

  return (
    <div className="showcase-column-track relative min-h-0 flex-1 overflow-hidden">
      <div
        key={cycleKey}
        className={`showcase-column flex flex-col gap-4 ${isScrolling ? "showcase-column-scrolling" : "showcase-column-idle"}`}
        style={
          {
            "--marquee-duration": `${column.scrollDuration}s`,
            animationDelay: `${column.scrollDelay}s`,
          } as CSSProperties
        }
      >
        {loop.map((card, index) => (
          <div
            key={`${card.src}-${index}`}
            className="showcase-card relative w-full shrink-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111] shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            style={{ height: card.height }}
          >
            <Image
              src={card.src}
              alt="Digital product and workplace showcase"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 40vw, 18vw"
              loading="lazy"
              quality={75}
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShowcaseGallery() {
  const { ref: sectionRef } = useSectionReveal();
  const [blurOpacity, setBlurOpacity] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [phase, setPhase] = useState<"intro" | "scroll">("intro");
  const [revealProgress, setRevealProgress] = useState(0);
  const [hasRevealed, setHasRevealed] = useState(false);

  const updateOnScroll = useCallback(() => {
    const section = sectionRef.current;
    const gallery = section?.querySelector(".showcase-gallery");
    if (!section || !gallery) return;

    const rect = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const progress = getRevealProgress(rect.top, viewportHeight);

    setRevealProgress(progress);

    if (progress >= 0.94) {
      setHasRevealed(true);
    }

    const galleryRect = gallery.getBoundingClientRect();
    const hiddenBottom = galleryRect.bottom - viewportHeight + 24;

    if (hiddenBottom <= 0) {
      setBlurOpacity(0);
      return;
    }

    setBlurOpacity(Math.min(hiddenBottom / 180, 1));
  }, []);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 1023px)").matches;

    if (mobile) {
      setHasRevealed(true);
      setRevealProgress(1);
      setBlurOpacity(0);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setRevealProgress(1);
      setHasRevealed(true);
      setBlurOpacity(0);
      return;
    }

    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateOnScroll]);

  useEffect(() => {
    if (!hasRevealed) return;

    const introTimer = window.setTimeout(() => setPhase("scroll"), INTRO_MS);

    const cycleTimer = window.setTimeout(() => {
      setPhase("intro");
      setCycleKey((key) => key + 1);
    }, CYCLE_MS);

    return () => {
      window.clearTimeout(introTimer);
      window.clearTimeout(cycleTimer);
    };
  }, [cycleKey, hasRevealed]);

  const galleryScale = 1.14 - 0.14 * revealProgress;
  const galleryTranslateY = -28 * (1 - revealProgress);
  const galleryBlur = 22 * (1 - revealProgress);
  const galleryOpacity = clamp(revealProgress * 1.1, 0, 1);

  const galleryStyle = {
    "--showcase-opacity": galleryOpacity,
    "--showcase-scale": galleryScale,
    "--showcase-translate-y": `${galleryTranslateY}px`,
    "--showcase-blur": `${galleryBlur}px`,
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      className="showcase-section relative px-6 pb-20 md:px-12 lg:px-16"
      aria-label="Platform showcase"
    >
      <div
        className="showcase-gallery relative mx-auto h-[min(72vh,680px)] max-w-[1400px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-black"
        style={galleryStyle}
      >
        <div className="showcase-perspective h-full w-full overflow-hidden">
          <div
            key={cycleKey}
            className={`showcase-stage flex h-full gap-4 px-4 pt-4 ${
              phase === "intro" ? "showcase-stage-intro" : "showcase-stage-scroll"
            }`}
          >
            {showcaseColumns.map((column, index) => (
              <MarqueeColumn
                key={index}
                column={column}
                isScrolling={phase === "scroll"}
                cycleKey={cycleKey}
              />
            ))}
          </div>
        </div>

        <div
          className="showcase-bottom-blur pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[42%] transition-opacity duration-300"
          style={{ opacity: blurOpacity }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
