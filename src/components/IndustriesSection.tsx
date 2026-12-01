"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { industryCards } from "@/data/industry-cards";

const FEATURED_INDUSTRY_LIMIT = 12;

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function IndustryCard({
  title,
  tag,
  image,
  imageClassName,
  index,
}: {
  title: string;
  tag: string;
  image: string;
  imageClassName?: string;
  index: number;
}) {
  const isLocalImage = image.startsWith("/");

  return (
    <article className="industry-showcase-card shrink-0" data-index={index}>
      <Link href="/services" className="industry-showcase-card-frame block">
        <div className="industry-showcase-card-media">
          <Image
            src={image}
            alt={`${title} industry digital solutions`}
            fill
            priority={index === 0}
            unoptimized={isLocalImage}
            sizes="(max-width: 768px) 260px, 300px"
            className={[
              "industry-showcase-card-image object-cover",
              imageClassName,
            ]
              .filter(Boolean)
              .join(" ")}
            draggable={false}
          />
          <div className="industry-showcase-card-media-overlay" aria-hidden />
          <div className="industry-showcase-card-media-glow" aria-hidden />
          <span className="industry-showcase-card-tag">{tag}</span>
          <span className="industry-showcase-card-index" aria-hidden>
            {formatIndex(index)}
          </span>
        </div>
        <div className="industry-showcase-card-body">
          <div className="industry-showcase-card-body-pattern" aria-hidden />
          <div className="industry-showcase-card-accent" aria-hidden />
          <div className="industry-showcase-card-footer">
            <h3 className="industry-showcase-card-title">{title}</h3>
            <span className="industry-showcase-card-cta" aria-hidden>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7" />
                <path d="M9 7h8v8" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function IndustriesSection() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollTargetRef = useRef(0);
  const scrollFrameRef = useRef(0);
  const [centeredIndex, setCenteredIndex] = useState(0);

  const updateCenteredCard = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const cards = viewport.querySelectorAll<HTMLElement>(".industry-showcase-card");
    if (!cards.length) return;

    const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(viewportCenter - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    cards.forEach((card, index) => {
      card.classList.toggle("is-centered", index === closestIndex);
    });
    setCenteredIndex(closestIndex);
  }, []);

  const animateScroll = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      scrollFrameRef.current = 0;
      return;
    }

    const current = viewport.scrollLeft;
    const target = scrollTargetRef.current;
    const delta = target - current;

    if (Math.abs(delta) < 0.6) {
      viewport.scrollLeft = target;
      scrollFrameRef.current = 0;
      updateCenteredCard();
      return;
    }

    viewport.scrollLeft = current + delta * 0.11;
    updateCenteredCard();
    scrollFrameRef.current = requestAnimationFrame(animateScroll);
  }, [updateCenteredCard]);

  const queueScroll = useCallback(
    (delta: number) => {
      const viewport = viewportRef.current;
      if (!viewport) return;

      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      scrollTargetRef.current = Math.max(
        0,
        Math.min(maxScroll, scrollTargetRef.current + delta),
      );

      if (!scrollFrameRef.current) {
        scrollFrameRef.current = requestAnimationFrame(animateScroll);
      }
    },
    [animateScroll],
  );

  useLayoutEffect(() => {
    updateCenteredCard();
  }, [updateCenteredCard]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    scrollTargetRef.current = viewport.scrollLeft;
    updateCenteredCard();

    const onWheel = (event: WheelEvent) => {
      const { deltaX, deltaY, shiftKey } = event;

      // Shift + wheel is treated as horizontal on many mice/trackpads
      if (shiftKey && Math.abs(deltaY) > Math.abs(deltaX)) {
        if (Math.abs(deltaY) < 1) return;
        event.preventDefault();
        queueScroll(deltaY);
        return;
      }

      // Only hijack clearly horizontal gestures — let vertical scroll pass through
      if (Math.abs(deltaX) <= Math.abs(deltaY) || Math.abs(deltaX) < 1) return;

      event.preventDefault();
      queueScroll(deltaX);
    };

    const onScroll = () => {
      if (!scrollFrameRef.current) {
        scrollTargetRef.current = viewport.scrollLeft;
        updateCenteredCard();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      scrollTargetRef.current = Math.min(scrollTargetRef.current, maxScroll);
      updateCenteredCard();
    });

    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("scroll", onScroll, { passive: true });
    resizeObserver.observe(viewport);

    return () => {
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();
      if (scrollFrameRef.current) cancelAnimationFrame(scrollFrameRef.current);
    };
  }, [queueScroll, updateCenteredCard]);

  return (
    <section
      className="industries-showcase-section py-16 md:py-20 lg:py-24"
      aria-labelledby="industries-showcase-heading"
    >
      <div className="mx-auto mb-10 max-w-[1680px] px-5 text-center md:mb-12 md:px-8 lg:mb-14 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] text-foreground uppercase md:text-[12px]">
          Industries We Serve
        </p>
        <h2
          id="industries-showcase-heading"
          className="mx-auto mt-4 max-w-[34rem] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.03em] text-foreground"
        >
          Trusted across every sector we build for
        </h2>
      </div>

      <div ref={viewportRef} className="industry-showcase-viewport" tabIndex={0}>
        <div className="industry-showcase-scroll">
          <div className="industry-showcase-edge" aria-hidden />
          {industryCards.slice(0, FEATURED_INDUSTRY_LIMIT).map((card, index) => (
            <IndustryCard
              key={card.title}
              title={card.title}
              tag={card.tag}
              image={card.image}
              imageClassName={card.imageClassName}
              index={index}
            />
          ))}
          <div className="industry-showcase-edge" aria-hidden />
        </div>
      </div>

      <div className="industry-showcase-meta">
        <p className="industry-showcase-counter">
          <span className="industry-showcase-counter-value">
            {formatIndex(centeredIndex)}
          </span>
          <span aria-hidden>/</span>
          <span>{formatIndex(FEATURED_INDUSTRY_LIMIT - 1)}</span>
        </p>
        <div className="industry-showcase-swipe-hint" aria-hidden>
          <svg
            className="industry-showcase-swipe-arrow industry-showcase-swipe-arrow--left"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <div className="industry-showcase-swipe-track">
            <span className="industry-showcase-swipe-dot" />
          </div>
          <svg
            className="industry-showcase-swipe-arrow industry-showcase-swipe-arrow--right"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
