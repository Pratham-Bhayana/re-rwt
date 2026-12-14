"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import StartProjectButton from "@/components/leads/StartProjectButton";
import Ico from "./Ico";
import { getGsapAsync } from "./gsap";

const CX = 800;
const CY = 250;

/** Fewer, longer paths — no per-path SVG filters (those caused the lag). */
const TRAILS = [
  `M0 40 H220 L340 140 H520 L640 200 H${CX - 70} L${CX} ${CY}`,
  `M1600 40 H1380 L1260 140 H1080 L960 200 H${CX + 70} L${CX} ${CY}`,
  `M400 0 V90 H560 L680 170 H${CX - 40} L${CX} ${CY}`,
  `M1200 0 V90 H1040 L920 170 H${CX + 40} L${CX} ${CY}`,
  `M0 320 H260 L380 260 H560 L680 260 H${CX - 60} L${CX} ${CY}`,
  `M1600 320 H1340 L1220 260 H1040 L920 260 H${CX + 60} L${CX} ${CY}`,
  // From lower left / right vertical edges (not bottom edge, not corners)
  `M0 640 H200 L340 500 H520 L660 360 H${CX - 70} L${CX} ${CY}`,
  `M1600 640 H1400 L1260 500 H1080 L940 360 H${CX + 70} L${CX} ${CY}`,
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
          intro
            .from("[data-h-core]", {
              scale: 0.85,
              autoAlpha: 0,
              duration: 0.9,
            })
            .from(
              "[data-h-in]",
              { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.06 },
              0.25,
            );
        });
      }, el);
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={root}
      className="lp-hero relative min-h-[100svh] overflow-hidden bg-[#f5f5f7] pt-[110px] md:pt-[124px]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_18%,#ffffff_0%,#f5f5f7_48%,#ebebef_100%)]" />
        <div className="lp-hero-vignette absolute inset-0" />
      </div>

      <svg
        viewBox="0 0 1600 900"
        className="lp-drl-svg pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="drl-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#fff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="drl-fade-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" />
            <stop offset="58%" stopColor="#fff" />
            <stop offset="100%" stopColor="#222" />
          </linearGradient>
          <mask id="drl-fade">
            <rect width="1600" height="900" fill="url(#drl-fade-grad)" />
          </mask>
        </defs>

        <g mask="url(#drl-fade)">
          <circle cx={CX} cy={CY} r="130" fill="url(#drl-halo)" />

          {TRAILS.map((d, i) => (
            <g key={d}>
              <path
                d={d}
                fill="none"
                stroke="#9a9aa4"
                strokeOpacity="0.4"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="lp-drl-beam"
                d={d}
                pathLength={1}
                fill="none"
                stroke="#ff6149"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animationDelay: `${-(i * 0.45)}s` }}
              />
            </g>
          ))}
        </g>
      </svg>

      <div
        data-h-core
        className="pointer-events-none absolute top-[27.8%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
      >
        <span className="lp-drl-aura" aria-hidden="true" />
        <div className="lp-drl-tile relative flex h-[88px] w-[88px] items-center justify-center overflow-hidden rounded-[24px] md:h-[104px] md:w-[104px] md:rounded-[28px]">
          <Image
            src="/logo-icon.png"
            alt="Rise With Tech"
            width={58}
            height={58}
            className="relative z-[1] h-[46px] w-[46px] object-contain brightness-0 invert md:h-[54px] md:w-[54px]"
            priority
          />
        </div>
      </div>

      <div className="lp-wrap relative z-10">
        <div
          className="h-[min(24vh,200px)] md:h-[min(26vh,220px)]"
          aria-hidden="true"
        />

        <div className="lp-hero-copy mx-auto max-w-[720px] pb-24 text-center md:pb-32">
          <h1
            data-h-in
            className="lp-h1 mx-auto max-w-[760px] text-[#0a0a0c]"
          >
            Websites, apps and AI, engineered as one system.
          </h1>

          <p
            data-h-in
            className="lp-body mx-auto mt-5 max-w-[520px] text-[#52525b]"
          >
            Rise With Tech is a Delhi-based web, software and AI development
            company. We design, build and run the digital products Indian
            businesses grow on.
          </p>

          <div
            data-h-in
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            <StartProjectButton className="lp-btn lp-btn-dark">
              Start a project
              <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </StartProjectButton>
            <a href="#services" className="lp-btn lp-btn-light">
              Explore services
            </a>
          </div>

          <ul
            data-h-in
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] text-[#71717a]"
          >
            {[
              "Websites from ₹25,000",
              "Milestones agreed upfront",
              "Care plans after launch",
            ].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Ico
                  name="check"
                  className="h-3.5 w-3.5 text-[#0a0a0c]"
                  strokeWidth={2.2}
                />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
