"use client";

import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import Ico from "./Ico";
import { SERVICES, href } from "./data";
import { getGsapAsync } from "./gsap";

const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

// bento spans on a 6-column grid (desktop)
const SPAN = ["md:col-span-3", "md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-3", "md:col-span-3"];

export default function Services() {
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
          gsap.from("[data-s-head] > *", {
            y: 24,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 75%" },
          });
          gsap.utils.toArray<HTMLElement>("[data-s-card]").forEach((card, i) => {
            gsap.fromTo(
              card,
              { y: 60, autoAlpha: 0, rotateX: -8 },
              {
                y: 0,
                autoAlpha: 1,
                rotateX: 0,
                ease: "none",
                scrollTrigger: { trigger: card, start: `top ${98 - (i % 3) * 3}%`, end: "top 70%", scrub: true },
              },
            );
            gsap.fromTo(
              card.querySelectorAll("[data-s-ico] path"),
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: card, start: "top 92%", end: "top 62%", scrub: true },
              },
            );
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
    <section ref={root} id="services" className="relative bg-[#07070a] pt-8 pb-28 text-white md:pb-36" aria-labelledby="services-heading">
      <div className="lp-dotgrid-dark pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(transparent,#000_20%,#000_80%,transparent)]" aria-hidden="true" />
      <div className="lp-wrap relative">
        <div data-s-head className="max-w-[560px]">
          <p className="lp-mono text-[#ff8a6b]">02 — Services</p>
          <h2 id="services-heading" className="lp-h2 mt-3">
            Everything your business runs on, <span className="text-white/45">under one roof.</span>
          </h2>
          <p className="lp-body mt-4 text-white/55">
            Ten services that plug into each other, so your website, app, AI and back office share one design system and one team.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-3 [perspective:1200px] sm:grid-cols-2 md:grid-cols-6">
          {SERVICES.map((s, i) => (
            <li key={s.id} data-s-card className={SPAN[i]}>
              <Link
                href={href(s.id)}
                onMouseMove={spot}
                className="lp-card-dark lp-spot group flex h-full min-h-[190px] flex-col justify-between overflow-hidden p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(140deg,rgba(255,90,60,0.22),rgba(124,92,255,0.18))] text-[#ffb19c] ring-1 ring-white/10">
                    <svg data-s-ico viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                      <Ico.Paths name={s.icon} />
                    </svg>
                  </span>
                  <span className="lp-mono text-white/30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="mt-8">
                  <h3 className="lp-h3 flex items-center gap-2">
                    {s.title}
                    <Ico name="arrowUpRight" className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={2} />
                  </h3>
                  <p className="lp-sm mt-1.5 max-w-[340px] text-white/55">{s.line}</p>
                  <p className="lp-mono mt-4 text-white/30">{s.tag}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
