"use client";

import { useEffect, useRef } from "react";
import Ico, { type IcoName } from "./Ico";
import { getGsapAsync } from "./gsap";

const STEPS: { t: string; d: string; icon: IcoName; w: string }[] = [
  { t: "Discover", d: "We map goals, audience, competitors and scope, and agree milestones before any work begins.", icon: "search", w: "Week 1" },
  { t: "Design", d: "Mobile-first wireframes and UI in your brand, reviewed with you early and often.", icon: "pen", w: "Week 2–3" },
  { t: "Build", d: "Performance-focused engineering in short, demonstrable cycles you can click through.", icon: "code", w: "Week 3–5" },
  { t: "Launch", d: "Cross-device testing, SEO basics, analytics and a controlled go-live.", icon: "rocket", w: "Week 6" },
  { t: "Grow", d: "Care plans, monitoring and improvements based on how real customers use it.", icon: "chart", w: "Ongoing" },
];

export default function Process() {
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
          gsap.fromTo(
            "[data-p-line]",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: "[data-p-list]", start: "top 65%", end: "bottom 65%", scrub: true },
            },
          );
          gsap.utils.toArray<HTMLElement>("[data-p-step]").forEach((step) => {
            const dot = step.querySelector("[data-p-dot]");
            const card = step.querySelector("[data-p-card]");
            const icon = step.querySelectorAll("[data-p-ico] path");
            const tl = gsap.timeline({
              scrollTrigger: { trigger: step, start: "top 72%", end: "top 45%", scrub: true },
            });
            tl.fromTo(card, { autoAlpha: 0.15, x: step.dataset.side === "l" ? -40 : 40 }, { autoAlpha: 1, x: 0, ease: "none" }, 0)
              .fromTo(dot, { scale: 0.4, backgroundColor: "#e4e4e7" }, { scale: 1, backgroundColor: "#ff5a3c", ease: "none" }, 0)
              .fromTo(icon, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.1 }, 0);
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
    <section ref={root} className="relative overflow-hidden bg-[#fafaf9] py-28 md:py-36" aria-labelledby="process-heading">
      <div className="lp-wrap">
        <div className="mx-auto max-w-[560px] text-center">
          <p className="lp-mono text-[#ff5a3c]">03 — How we work</p>
          <h2 id="process-heading" className="lp-h2 mt-3">
            From brief to live in weeks, <span className="text-[#a1a1aa]">not quarters.</span>
          </h2>
          <p className="lp-body mt-4 text-[#71717a]">A typical marketing website ships in 4–6 weeks. Custom software and AI projects run in clear milestones you approve.</p>
        </div>

        <ol data-p-list className="relative mx-auto mt-16 max-w-[880px]">
          <span className="absolute top-0 bottom-0 left-[19px] w-px bg-[#e4e4e7] md:left-1/2" aria-hidden="true" />
          <span data-p-line className="absolute top-0 bottom-0 left-[19px] w-px origin-top bg-[linear-gradient(#ff5a3c,#7c5cff)] md:left-1/2" aria-hidden="true" />
          {STEPS.map((s, i) => {
            const left = i % 2 === 0;
            return (
              <li key={s.t} data-p-step data-side={left ? "l" : "r"} className="relative grid grid-cols-[40px_1fr] gap-4 pb-10 last:pb-0 md:grid-cols-[1fr_40px_1fr] md:gap-8">
                <div className={`hidden md:block ${left ? "md:order-3" : "md:order-1"}`} />
                <div className="relative flex justify-center md:order-2">
                  <span data-p-dot className="relative z-10 mt-5 h-3 w-3 rounded-full bg-[#e4e4e7] ring-4 ring-[#fafaf9]" />
                </div>
                <div data-p-card className={`lp-card p-5 ${left ? "md:order-1 md:text-right" : "md:order-3"}`}>
                  <div className={`flex items-center gap-3 ${left ? "md:flex-row-reverse" : ""}`}>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1ee] text-[#ff5a3c]">
                      <svg data-p-ico viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                        <Ico.Paths name={s.icon} />
                      </svg>
                    </span>
                    <div>
                      <h3 className="lp-h3">{s.t}</h3>
                      <p className="lp-mono text-[#a1a1aa]">{s.w}</p>
                    </div>
                  </div>
                  <p className="lp-sm mt-3 text-[#71717a]">{s.d}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
