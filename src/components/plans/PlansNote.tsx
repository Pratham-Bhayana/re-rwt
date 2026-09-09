"use client";

import { pricingNote } from "@/data/plans";
import { revealMotionClass, useReveal } from "@/components/services/useReveal";

export default function PlansNote() {
  const { ref, revealed } = useReveal({ threshold: 0.12 });

  return (
    <section
      ref={ref}
      className="plans-note bg-[#f7f7f7] py-14 md:py-16 lg:py-20"
      aria-labelledby="plans-note-heading"
    >
      <div className="mx-auto w-full max-w-[860px] px-5 md:px-8 lg:px-10">
        <div
          className={`plans-note-card ${revealMotionClass(revealed)}`}
        >
          <h2
            id="plans-note-heading"
            className="text-[clamp(1.25rem,2.2vw,1.5rem)] font-semibold tracking-[-0.02em] text-foreground"
          >
            {pricingNote.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#666]">
            {pricingNote.intro}
          </p>
          <ul className="plans-note-list">
            {pricingNote.factors.map((factor, index) => (
              <li
                key={factor}
                className={`plans-note-item ${revealMotionClass(revealed)}`}
                style={{
                  transitionDelay: revealed ? `${120 + index * 50}ms` : undefined,
                }}
              >
                {factor}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
