"use client";

import { useSectionReveal } from "@/hooks/useSectionReveal";

const reasons = [
  {
    number: "01",
    title: "Built Around Business Needs",
    description:
      "We create technology that solves practical business challenges, not just technical requirements.",
  },
  {
    number: "02",
    title: "More Than Just Development",
    description:
      "From websites and software to AI, branding, and business systems, we bring everything together under one roof.",
  },
  {
    number: "03",
    title: "Clear Systems, Not Complexity",
    description:
      "We focus on structured, easy-to-manage digital environments that help teams work faster and more efficiently.",
  },
  {
    number: "04",
    title: "Transparency at Every Step",
    description:
      "We believe businesses should always have clarity into what is being built, how it works, and how it supports growth.",
  },
  {
    number: "05",
    title: "Designed to Scale",
    description:
      "Everything we build is created with long-term performance, flexibility, and future growth in mind.",
  },
  {
    number: "06",
    title: "Technology That Feels Usable",
    description:
      "Powerful systems only matter when people can actually use them. We build tools, workflows, and interfaces that are practical for real teams.",
  },
];

function revealClass(revealed: boolean) {
  return ["about-reveal", revealed ? "about-reveal--visible" : ""]
    .filter(Boolean)
    .join(" ");
}

export default function AboutWhy() {
  const { ref, revealed } = useSectionReveal();

  return (
    <section
      ref={ref}
      id="why-rwt"
      className="scroll-mt-[82px] bg-[#f7f7f7] py-20 md:py-24 lg:py-28"
      aria-labelledby="about-why-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <div
          className={`mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between ${revealClass(revealed)}`}
        >
          <div className="max-w-[520px]">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-black/40 uppercase">
              Why Rise With Tech
            </p>
            <h2
              id="about-why-heading"
              className="mt-3 text-[clamp(2.2rem,4.8vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.035em] text-foreground"
            >
              Technology shaped by{" "}
              <span className="text-[var(--accent)]">real business needs</span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[clamp(0.98rem,1.4vw,1.06rem)] leading-[1.68] text-black/55 lg:text-right">
            Six reasons businesses choose us when they need more than a vendor,
            and a partner who understands how they actually work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-2 lg:gap-6">
          {reasons.map((item, index) => (
            <article
              key={item.number}
              className={`group relative overflow-hidden rounded-2xl border border-black/[0.06] bg-white pl-6 pr-6 py-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1 hover:border-[rgba(255,97,73,0.2)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] md:pl-7 md:pr-7 md:py-8 ${revealClass(revealed)}`}
              style={{ transitionDelay: `${revealed ? 100 + index * 70 : 0}ms` }}
            >
              <div
                className="absolute top-0 bottom-0 left-0 w-1 bg-[var(--accent)] opacity-80 transition-[width,opacity] duration-500 group-hover:w-1.5 group-hover:opacity-100"
                aria-hidden
              />

              <span
                className="pointer-events-none absolute right-5 bottom-3 select-none text-[clamp(3.5rem,8vw,5rem)] leading-none font-bold tracking-[-0.04em] text-black/[0.04] transition-colors duration-500 group-hover:text-[rgba(255,97,73,0.08)]"
                aria-hidden
              >
                {item.number}
              </span>

              <div className="relative z-[1] pr-10">
                <h3 className="text-[clamp(1.08rem,1.6vw,1.2rem)] leading-[1.28] font-semibold tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[38rem] text-[clamp(0.92rem,1.2vw,0.98rem)] leading-[1.68] text-black/55">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
