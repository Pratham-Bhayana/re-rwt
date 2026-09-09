"use client";

import { servicesIntro } from "@/data/services";
import { revealMotionClass, useReveal } from "./useReveal";

export default function ServicesIntro() {
  const { ref, revealed } = useReveal({ threshold: 0.18 });

  return (
    <section
      ref={ref}
      className="services-intro bg-white py-20 md:py-24 lg:py-28"
      aria-labelledby="services-intro-heading"
    >
      <div className="mx-auto w-full max-w-[1080px] px-5 md:px-8 lg:px-10">
        <p
          className={revealMotionClass(revealed)}
          style={{ transitionDelay: revealed ? "0ms" : undefined }}
        >
          <span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase md:text-[12px]">
            {servicesIntro.eyebrow}
          </span>
        </p>

        <h2
          id="services-intro-heading"
          className={`${revealMotionClass(revealed)} mt-4 max-w-[48rem] text-[clamp(1.75rem,3.2vw,2.35rem)] leading-[1.14] font-medium tracking-[-0.03em] text-foreground`}
          style={{ transitionDelay: revealed ? "80ms" : undefined }}
        >
          Digital services designed for how modern businesses actually operate.
        </h2>

        <div className="mt-8 space-y-5 md:mt-10">
          {servicesIntro.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 24)}
              className={`${revealMotionClass(revealed)} max-w-[52rem] text-[clamp(1rem,1.55vw,1.08rem)] leading-[1.78] text-[#5a5a5a]`}
              style={{ transitionDelay: revealed ? `${160 + index * 90}ms` : undefined }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
