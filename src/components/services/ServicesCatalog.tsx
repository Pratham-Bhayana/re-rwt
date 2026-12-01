"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { services } from "@/data/services";
import { serviceSlugById } from "@/data/seo-services";
import {
  chapterFocus,
  chapterLocalProgress,
  useSectionScroll,
} from "@/components/about/chapterScroll";
import { useStaticScrollLayout } from "@/hooks/useStaticScrollLayout";
import { revealMotionClass, useReveal } from "./useReveal";

const SERVICE_COUNT = services.length;

export default function ServicesCatalog() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const headerReveal = useReveal({ threshold: 0.2 });
  const staticLayout = useStaticScrollLayout();
  const progress = useSectionScroll(sectionRef, staticLayout);

  const focuses = services.map((_, index) =>
    staticLayout ? 1 : chapterFocus(progress, index, SERVICE_COUNT),
  );
  const dominantIndex = focuses.indexOf(Math.max(...focuses));

  useEffect(() => {
    if (staticLayout) return;

    const stage = stageRef.current;
    const panel = panelRefs.current[dominantIndex];
    if (!stage || !panel) return;

    const syncHeight = () => {
      stage.style.minHeight = `${panel.offsetHeight}px`;
    };

    syncHeight();

    const observer = new ResizeObserver(syncHeight);
    observer.observe(panel);

    return () => observer.disconnect();
  }, [dominantIndex, staticLayout]);

  const scrollToService = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const slice = section.offsetHeight / SERVICE_COUNT;
    const target = section.offsetTop + slice * index + slice * 0.08;

    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="services-catalog-section"
      aria-labelledby="services-catalog-heading"
    >
      <div className="services-catalog-sticky">
        <div className="services-catalog-texture" aria-hidden />

        <div className="services-catalog-progress" aria-hidden>
          <span
            className="services-catalog-progress-fill"
            style={{ transform: `scaleX(${staticLayout ? 1 : progress})` }}
          />
        </div>

        <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
          <header
            ref={headerReveal.ref}
            className={`services-catalog-header ${revealMotionClass(headerReveal.revealed)}`}
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase md:text-[12px]">
              Our services
            </p>
            <h2
              id="services-catalog-heading"
              className="mt-2 max-w-[40rem] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-foreground"
            >
              Ten disciplines. One integrated team.
            </h2>
            <p className="mt-3 max-w-[36rem] text-[15px] leading-[1.7] text-[#656565] md:text-[16px]">
              Scroll to move through our service stack — each layer reveals what
              we build, manage, and scale for modern businesses.
            </p>
          </header>

          <div className="services-catalog-layout">
            <aside className="services-catalog-rail" aria-label="Service navigation">
              <div className="services-catalog-rail-track" aria-hidden>
                <span
                  className="services-catalog-rail-fill"
                  style={{
                    transform: `scaleY(${staticLayout ? 1 : progress})`,
                  }}
                />
              </div>
              <ul className="services-catalog-rail-list">
                {services.map((service, index) => {
                  const isActive = dominantIndex === index;
                  const local = chapterLocalProgress(
                    progress,
                    index,
                    SERVICE_COUNT,
                  );

                  return (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() => scrollToService(index)}
                        className={`services-catalog-rail-item${isActive ? " is-active" : ""}`}
                        aria-current={isActive ? "true" : undefined}
                      >
                        <span className="services-catalog-rail-marker" aria-hidden />
                        <span className="services-catalog-rail-number">
                          {service.number}
                        </span>
                        <span
                          className="services-catalog-rail-label"
                          style={{ opacity: isActive ? 1 : 0.35 + local * 0.45 }}
                        >
                          {service.shortLabel}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            <div ref={stageRef} className="services-catalog-stage">
              {staticLayout
                ? services.map((service) => (
                    <article
                      key={service.id}
                      className="services-catalog-panel is-static"
                    >
                      <ServicePanelContent service={service} isActive />
                    </article>
                  ))
                : services.map((service, index) => {
                    const focus = chapterFocus(progress, index, SERVICE_COUNT);
                    const isActive = dominantIndex === index;
                    const local = chapterLocalProgress(
                      progress,
                      index,
                      SERVICE_COUNT,
                    );

                    return (
                      <article
                        key={service.id}
                        ref={(node) => {
                          panelRefs.current[index] = node;
                        }}
                        className={`services-catalog-panel${isActive ? " is-active" : ""}`}
                        style={{
                          opacity: focus,
                          filter: `blur(${(1 - focus) * 4}px)`,
                          transform: `translate3d(0, ${(1 - focus) * 20}px, 0) scale(${0.97 + focus * 0.03})`,
                          zIndex: isActive ? 2 : 1,
                        }}
                        aria-hidden={focus < 0.06}
                      >
                        <div
                          className="services-catalog-panel-inner"
                          style={{
                            borderColor: isActive
                              ? `rgba(255, 97, 73, ${0.2 + local * 0.45})`
                              : "rgba(0, 0, 0, 0.08)",
                          }}
                        >
                          <ServicePanelContent
                            service={service}
                            isActive={isActive}
                          />
                        </div>
                      </article>
                    );
                  })}
            </div>
          </div>

          {!staticLayout && progress < 0.03 ? (
            <p className="services-catalog-hint" aria-hidden>
              Scroll to explore our services
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ServicePanelContent({
  service,
  isActive,
}: {
  service: (typeof services)[number];
  isActive: boolean;
}) {
  const slug = serviceSlugById[service.id];

  return (
    <>
      <div className="services-catalog-panel-head">
        <span className="services-catalog-panel-number">{service.number}</span>
        <h3 className="services-catalog-panel-title">
          {slug ? (
            <Link
              href={`/services/${slug}`}
              className="transition-opacity hover:opacity-80"
            >
              {service.title}
            </Link>
          ) : (
            service.title
          )}
        </h3>
        <p className="services-catalog-panel-summary">{service.summary}</p>
        {slug ? (
          <Link
            href={`/services/${slug}`}
            className="mt-4 inline-flex text-[13px] font-medium tracking-[0.02em] text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            View full service page →
          </Link>
        ) : null}
      </div>

      <div className="services-catalog-panel-body">
        {service.sections.map((section) => (
          <div key={section.label ?? service.id} className="services-catalog-block">
            {section.label ? (
              <p className="services-catalog-block-label">{section.label}</p>
            ) : null}
            <ul className="services-catalog-features">
              {section.items.map((item, itemIndex) => (
                <li
                  key={item}
                  className={`services-catalog-feature${isActive ? " is-revealed" : ""}`}
                  style={
                    isActive
                      ? { animationDelay: `${0.08 + itemIndex * 0.035}s` }
                      : undefined
                  }
                >
                  <span className="services-catalog-feature-dot" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
