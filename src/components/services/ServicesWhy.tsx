"use client";

import { whyChooseServices } from "@/data/services";
import { revealMotionClass, useReveal } from "./useReveal";

export default function ServicesWhy() {
  const { ref, revealed } = useReveal({ threshold: 0.12 });

  return (
    <section
      ref={ref}
      className="services-why bg-white py-20 md:py-24 lg:py-28"
      aria-labelledby="services-why-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <div className="services-why-header text-center">
          <p
            className={revealMotionClass(revealed)}
            style={{ transitionDelay: revealed ? "0ms" : undefined }}
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase md:text-[12px]">
              Why choose us
            </span>
          </p>
          <h2
            id="services-why-heading"
            className={`${revealMotionClass(revealed)} mx-auto mt-3 max-w-[40rem] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.03em] text-foreground`}
            style={{ transitionDelay: revealed ? "90ms" : undefined }}
          >
            Why businesses choose our services
          </h2>
        </div>

        <div className="services-why-grid">
          {whyChooseServices.map((reason, index) => (
            <article
              key={reason.number}
              className={`services-why-card group ${revealMotionClass(revealed)}`}
              style={{
                transitionDelay: revealed ? `${180 + index * 80}ms` : undefined,
              }}
            >
              <span className="services-why-number">{reason.number}</span>
              <h3 className="services-why-title">{reason.title}</h3>
              <p className="services-why-body">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
