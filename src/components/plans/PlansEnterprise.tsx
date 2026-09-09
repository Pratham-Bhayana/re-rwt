"use client";

import Link from "next/link";
import { enterpriseEngagement } from "@/data/plans";
import { revealMotionClass, useReveal } from "@/components/services/useReveal";

export default function PlansEnterprise() {
  const { ref, revealed } = useReveal({ threshold: 0.12 });

  return (
    <section
      ref={ref}
      className="plans-enterprise bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="plans-enterprise-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <div className={`plans-enterprise-card ${revealMotionClass(revealed)}`}>
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.14) 0.45px, transparent 0.45px)",
              backgroundSize: "4px 4px",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[rgba(255,97,73,0.16)] via-transparent to-transparent"
            aria-hidden
          />

          <div className="relative z-[1] grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
                {enterpriseEngagement.subtitle}
              </p>
              <h2
                id="plans-enterprise-heading"
                className="mt-3 text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-white"
              >
                {enterpriseEngagement.title}
              </h2>
              <p className="mt-4 max-w-[38rem] text-[15px] leading-[1.72] text-white/65 md:text-[16px]">
                {enterpriseEngagement.description}
              </p>
            </div>

            <div className="plans-enterprise-price-block">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-white/45 uppercase">
                {enterpriseEngagement.priceLabel}
              </p>
              <p className="mt-2 text-[clamp(2rem,4vw,2.75rem)] leading-none font-semibold tracking-[-0.04em] text-white">
                {enterpriseEngagement.price}
              </p>
              <p className="mt-3 text-[14px] leading-[1.6] text-white/55">
                {enterpriseEngagement.priceNote}
              </p>
              <Link href="/#contact" className="plans-enterprise-cta">
                Discuss your requirements
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
