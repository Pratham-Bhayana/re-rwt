"use client";

import Link from "next/link";
import { revealMotionClass, useReveal } from "./useReveal";

export default function ServicesCta() {
  const { ref, revealed } = useReveal({ threshold: 0.12 });

  return (
    <section
      ref={ref}
      className="bg-white px-5 py-14 md:px-8 md:py-16 lg:px-10 lg:py-20"
      aria-labelledby="services-cta-heading"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="relative overflow-hidden rounded-[22px] bg-[#0a0a0a] px-6 py-12 text-center md:rounded-[28px] md:px-12 md:py-16 lg:px-16 lg:py-[4.5rem]">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.12) 0.45px, transparent 0.45px), radial-gradient(circle, rgba(255,255,255,0.06) 0.35px, transparent 0.35px)",
              backgroundSize: "4px 4px, 6px 6px",
              backgroundPosition: "0 0, 2px 3px",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[rgba(255,97,73,0.14)] via-transparent to-transparent"
            aria-hidden
          />

          <div className="relative z-[1] mx-auto max-w-[760px]">
            <h2
              id="services-cta-heading"
              className={`text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white ${revealMotionClass(revealed)}`}
              style={{ transitionDelay: revealed ? "60ms" : undefined }}
            >
              Build the systems your business actually needs.
            </h2>
            <p
              className={`mx-auto mt-5 max-w-[600px] text-[clamp(1rem,1.5vw,1.08rem)] leading-[1.72] text-white/68 ${revealMotionClass(revealed)}`}
              style={{ transitionDelay: revealed ? "140ms" : undefined }}
            >
              Whether you&apos;re launching a new platform, improving your digital
              presence, building internal tools, or exploring AI and automation,
              Rise With Tech is ready to help you move forward with clarity.
            </p>
            <div
              className={`mt-9 flex justify-center md:mt-10 ${revealMotionClass(revealed)}`}
              style={{ transitionDelay: revealed ? "220ms" : undefined }}
            >
              <Link
                href="/plans"
                className="inline-flex h-[48px] items-center justify-center rounded-full bg-[var(--accent)] px-7 text-[14px] font-medium tracking-[0.01em] text-white transition-[transform,opacity,box-shadow] duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_12px_32px_rgba(255,97,73,0.35)]"
              >
                Explore Our Plans
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
