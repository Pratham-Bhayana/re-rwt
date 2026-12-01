"use client";

import { useEffect, useRef } from "react";
import Ico, { type IcoName } from "../Ico";
import { getGsapAsync } from "../gsap";

type Fact = {
  k: string;
  v: string;
  icon: IcoName;
  tag: string;
};

export default function ServiceFacts({ facts }: { facts: Fact[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          gsap.utils.toArray<HTMLElement>("[data-fact-card]").forEach((card, i) => {
            gsap.fromTo(
              card,
              { y: 56, autoAlpha: 0, rotateX: -6 },
              {
                y: 0,
                autoAlpha: 1,
                rotateX: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: `top ${98 - (i % 4) * 3}%`,
                  end: "top 72%",
                  scrub: true,
                },
              },
            );

            const paths = card.querySelectorAll<SVGPathElement>("[data-fact-ico] path");
            if (paths.length) {
              gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
              gsap.fromTo(
                paths,
                { strokeDashoffset: 1 },
                {
                  strokeDashoffset: 0,
                  ease: "none",
                  stagger: 0.06,
                  scrollTrigger: {
                    trigger: card,
                    start: "top 92%",
                    end: "top 65%",
                    scrub: true,
                  },
                },
              );
            }
          });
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
    <section ref={root} className="relative z-[1] bg-[#07070a] py-14 md:py-16" aria-label="Key facts">
      <div className="lp-dotgrid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="lp-wrap relative">
        <ul className="grid grid-cols-1 gap-4 [perspective:1200px] sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {facts.map((f, i) => (
            <li
              key={f.k}
              data-fact-card
              className="group relative flex min-h-[236px] flex-col overflow-hidden rounded-[22px] bg-[linear-gradient(155deg,#151518_0%,#0c0c10_48%,#120e12_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,180,150,0.22),inset_-1px_0_0_rgba(255,120,90,0.12),inset_0_0_0_1px_rgba(255,255,255,0.06)] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[248px] sm:p-7"
            >
              <div
                className="pointer-events-none absolute -top-16 -right-10 h-40 w-40 rounded-full bg-[#ff5a3c] opacity-[0.18] blur-[48px] transition-opacity duration-500 group-hover:opacity-[0.28]"
                aria-hidden
              />
              <div className="relative flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[linear-gradient(145deg,#1c1524,#0a0a0c)] text-[#ff8a6b] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                  <svg
                    data-fact-ico
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden
                  >
                    <Ico.Paths name={f.icon} />
                  </svg>
                </span>
                <span className="lp-mono text-white/30">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="relative mt-9 flex min-h-0 flex-1 flex-col">
                <h3 className="text-[1.08rem] leading-tight font-semibold tracking-[-0.025em] text-white">{f.k}</h3>
                <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.55] text-white/55">{f.v}</p>
                <p className="lp-mono mt-auto pt-8 text-white/30">{f.tag}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
