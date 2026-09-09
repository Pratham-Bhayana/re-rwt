"use client";

import { useSectionReveal } from "@/hooks/useSectionReveal";

const phases = [
  {
    number: "01.",
    title: "Global Digital Empowerment",
    description:
      "At Rise With Tech, we empower organizations across the globe to succeed in an AI-driven world. Whether you're a growing business, an established enterprise, or a technology-focused company, we deliver modern digital experiences through web development, custom software, AI automation, cloud hosting, maintenance, branding, and digital marketing.",
  },
  {
    number: "02.",
    title: "AI-Driven Innovation",
    description:
      "By combining emerging AI technologies with scalable digital solutions, we help businesses streamline operations, enhance customer experiences, and accelerate growth. Our goal is simple—to provide everything your business needs to thrive and lead in today's rapidly evolving digital landscape.",
  },
  {
    number: "03.",
    title: "Partnership for the Future",
    description:
      "We build more than products—we build lasting partnerships. From launch to long-term growth, our team stays beside you with continuous support, cloud reliability, and evolving strategies so your business remains competitive, resilient, and ready for whatever comes next in the AI era.",
  },
];

export default function PhasesSection() {
  const { ref, revealed } = useSectionReveal();

  return (
    <section
      ref={ref}
      className={`phases-section bg-white py-20 md:py-24 lg:py-28${revealed ? " phases-section--revealed" : ""}`}
      aria-labelledby="phases-heading"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 md:px-8 lg:px-10">
        <div className="phases-header text-center">
          <p className="phases-eyebrow phases-reveal phases-reveal-eyebrow text-[13px] font-medium tracking-[0.16em] uppercase md:text-[14px]">
            Rise With Tech
          </p>
          <h2
            id="phases-heading"
            className="phases-reveal phases-reveal-heading mx-auto mt-3 max-w-[40rem] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-foreground"
          >
            in the Era of AI
          </h2>
        </div>

        <div className="phases-grid">
          {phases.map((phase, index) => (
            <article
              key={phase.number}
              className={`phases-card phases-reveal phases-reveal-card phases-reveal-card--${index} group relative flex min-h-[300px] w-full min-w-0 flex-col overflow-hidden rounded-[20px] p-7 md:min-h-[340px] md:p-8 lg:min-h-[360px]`}
            >
              <div className="phases-card-content relative z-10 flex h-full flex-col">
                <span className="phases-number text-[13px] font-medium tracking-[0.01em] md:text-[14px]">
                  {phase.number}
                </span>
                <h3 className="phases-card-title mt-5 text-[1.125rem] font-semibold leading-snug tracking-[-0.02em] md:mt-6 md:text-[1.2rem]">
                  {phase.title}
                </h3>
                <p className="phases-card-body mt-4 text-[14px] leading-[1.6] font-normal md:mt-5 md:text-[15px]">
                  {phase.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
