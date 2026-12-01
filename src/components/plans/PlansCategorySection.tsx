"use client";

import Link from "next/link";
import type { PricingCategory } from "@/data/plans";
import { revealMotionClass, useReveal } from "@/components/services/useReveal";

type PlansCategorySectionProps = {
  category: PricingCategory;
  index: number;
};

export default function PlansCategorySection({
  category,
  index,
}: PlansCategorySectionProps) {
  const { ref, revealed } = useReveal({ threshold: 0.08 });

  return (
    <section
      ref={ref}
      id={category.id}
      className={`plans-category scroll-mt-[148px] py-16 md:py-20 lg:py-24${index % 2 === 1 ? " plans-category--alt" : ""}`}
      aria-labelledby={`${category.id}-heading`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <header className="plans-category-header">
          <p
            className={revealMotionClass(revealed)}
            style={{ transitionDelay: revealed ? "0ms" : undefined }}
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase md:text-[12px]">
              {category.number} — Plans
            </span>
          </p>
          <h2
            id={`${category.id}-heading`}
            className={`${revealMotionClass(revealed)} mt-3 max-w-[40rem] text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.1] font-medium tracking-[-0.03em] text-foreground`}
            style={{ transitionDelay: revealed ? "80ms" : undefined }}
          >
            {category.title}
          </h2>
        </header>

        <div className="plans-grid">
          {category.plans.map((plan, planIndex) => (
            <article
              key={plan.id}
              className={`plans-card${plan.highlighted ? " plans-card--featured" : ""} ${revealMotionClass(revealed)}`}
              style={{
                transitionDelay: revealed ? `${140 + planIndex * 90}ms` : undefined,
              }}
            >
              {plan.badge ? (
                <span className="plans-card-badge">{plan.badge}</span>
              ) : null}

              <div className="plans-card-top">
                <h3 className="plans-card-name">
                  <Link
                    href={`/plans/${plan.id}`}
                    className="transition-opacity hover:opacity-80"
                  >
                    {plan.name}
                  </Link>
                </h3>
                <div className="plans-card-price-row">
                  <span className="plans-card-price">{plan.price}</span>
                  {plan.period ? (
                    <span className="plans-card-period">{plan.period}</span>
                  ) : null}
                </div>
                <p className="plans-card-description">{plan.description}</p>
              </div>

              <div className="plans-card-divider" aria-hidden />

              <div className="plans-card-body">
                <p className="plans-card-includes">Includes</p>
                <ul className="plans-card-features">
                  {plan.features.map((feature) => (
                    <li key={feature} className="plans-card-feature">
                      <span className="plans-card-check" aria-hidden>
                        <svg viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 6.2 4.8 8.5 9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <Link href={`/plans/${plan.id}`} className="plans-card-cta">
                  View package details
                </Link>
                <Link
                  href="/contact"
                  className="text-center text-[13px] font-medium text-[#666] transition-colors hover:text-foreground"
                >
                  Discuss this plan
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
