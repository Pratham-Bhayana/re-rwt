"use client";

import { supportedIndustries } from "@/data/services";
import { revealMotionClass, useReveal } from "./useReveal";

export default function ServicesIndustries() {
  const { ref, revealed } = useReveal({ threshold: 0.12 });

  return (
    <section
      ref={ref}
      className="services-industries bg-[#f7f7f7] py-20 md:py-24 lg:py-28"
      aria-labelledby="services-industries-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <div className="services-industries-header">
          <p
            className={revealMotionClass(revealed)}
            style={{ transitionDelay: revealed ? "0ms" : undefined }}
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase md:text-[12px]">
              Industries we support
            </span>
          </p>
          <h2
            id="services-industries-heading"
            className={`${revealMotionClass(revealed)} mt-3 max-w-[34rem] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.03em] text-foreground`}
            style={{ transitionDelay: revealed ? "90ms" : undefined }}
          >
            Built to adapt across sectors
          </h2>
          <p
            className={`${revealMotionClass(revealed)} mt-4 max-w-[40rem] text-[15px] leading-[1.7] text-[#656565] md:text-[16px]`}
            style={{ transitionDelay: revealed ? "170ms" : undefined }}
          >
            Our services are designed to adapt across industries, from regulated
            financial platforms to fast-moving startups and enterprise operations.
          </p>
        </div>

        <ul className="services-industries-grid">
          {supportedIndustries.map((industry, index) => (
            <li
              key={industry}
              className={`services-industries-chip ${revealMotionClass(revealed)}`}
              style={{
                transitionDelay: revealed ? `${220 + index * 45}ms` : undefined,
              }}
            >
              <span className="services-industries-chip-index" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
