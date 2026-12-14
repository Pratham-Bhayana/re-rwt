"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import LeadForm from "@/components/leads/LeadForm";
import Ico from "./Ico";
import { getGsapAsync } from "./gsap";

export default function Cta() {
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
          const st = { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true };
          gsap.fromTo("[data-c-arc]", { xPercent: -50, y: 160, scale: 0.85 }, { xPercent: -50, y: 0, scale: 1, ease: "none", scrollTrigger: st });
          gsap.fromTo("[data-c-copy]", { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "none", scrollTrigger: { ...st, end: "center 70%" } });
          gsap.fromTo("[data-c-ring]", { rotate: -30 }, { rotate: 30, transformOrigin: "50% 50%", ease: "none", scrollTrigger: st });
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
    <section ref={root} className="bg-white px-3 pb-3 md:px-4 md:pb-4" aria-labelledby="cta-heading">
      <div className="relative overflow-hidden rounded-[28px] bg-[#07070a] px-6 pt-28 pb-44 text-center text-white md:pt-36 md:pb-56">
        <div className="lp-stripes absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_100%,#000,transparent)]" aria-hidden="true" />
        <svg data-c-ring viewBox="0 0 800 800" className="pointer-events-none absolute top-1/2 left-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden="true">
          {[120, 200, 280, 360].map((r, i) => (
            <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray={i % 2 ? "2 8" : undefined} />
          ))}
          {[0, 72, 144, 216, 288].map((a, i) => {
            const r = [200, 280, 360, 280, 200][i];
            const x = Math.round((400 + Math.cos((a * Math.PI) / 180) * r) * 100) / 100;
            const y = Math.round((400 + Math.sin((a * Math.PI) / 180) * r) * 100) / 100;
            return <circle key={a} cx={x} cy={y} r="4" fill={i % 2 ? "#7c5cff" : "#ff5a3c"} />;
          })}
        </svg>
        <div data-c-arc className="lp-glow-arc !top-[72%]" aria-hidden="true" />

        <div data-c-copy className="relative mx-auto max-w-[620px]">
          <p className="lp-mono text-[#ff8a6b]">Let&apos;s build</p>
          <h2 id="cta-heading" className="mt-4 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
            Your next release starts with a 30-minute call.
          </h2>
          <p className="lp-body mx-auto mt-5 max-w-[460px] text-white/55">
            Tell us what you&apos;re building. You&apos;ll leave with a scope, a timeline and a clear price.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <Link href="/contact" className="lp-btn beam bg-white text-[#0a0a0c] hover:bg-[#f4f4f5]">
              Book a free call
              <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
            <a href="mailto:sale@risewithtech.com" className="lp-btn lp-btn-ghost-dark">sale@risewithtech.com</a>
          </div>
          <div className="mx-auto mt-10 max-w-lg text-left">
            <LeadForm variant="compact" />
          </div>
        </div>
      </div>
    </section>
  );
}
