"use client";

import { useSectionReveal } from "@/hooks/useSectionReveal";

const priorities = [
  {
    number: "01",
    title: "Practical Innovation",
    description:
      "Building technology that solves real business challenges, not just technical requirements.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-6 w-6">
        <path
          d="M12 3v4M12 17v4M5 12H3M21 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M17.7 6.3l1.4-1.4M4.9 19.1l1.4-1.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Clarity & Structure",
    description:
      "Creating digital systems that are easy to manage, easy to understand, and built for long-term use.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-6 w-6">
        <rect x="4" y="5" width="16" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="4" y="14" width="10" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 16.5h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Quality & Scalability",
    description:
      "Delivering work that is thoughtfully designed, technically strong, and ready to grow with the business.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-6 w-6">
        <path
          d="M4 18V8l8-4 8 4v10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9 18V12h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Transparency & Trust",
    description:
      "Ensuring businesses have full visibility into the process, the systems, and the value being created.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-6 w-6">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Business-Centered Thinking",
    description:
      "Looking beyond the project itself to understand how technology can improve operations, customer experience, and growth.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-6 w-6">
        <path
          d="M6 18V9l6-4 6 4v9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9 18v-4h6v4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Continuous Evolution",
    description:
      "Embracing new tools, AI capabilities, and modern development practices to keep businesses ahead of change.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-6 w-6">
        <path
          d="M12 4a8 8 0 1 1-5.66 13.66"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M12 8v4l2.5 2.5M8 4H4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function revealClass(revealed: boolean) {
  return ["about-reveal", revealed ? "about-reveal--visible" : ""]
    .filter(Boolean)
    .join(" ");
}

export default function AboutPriorities() {
  const { ref, revealed } = useSectionReveal();

  return (
    <section
      ref={ref}
      id="priorities"
      className="scroll-mt-[82px] bg-white py-20 md:py-24 lg:py-28"
      aria-labelledby="about-priorities-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <header
          className={`mx-auto max-w-[720px] text-center ${revealClass(revealed)}`}
        >
          <p className="text-[11px] font-semibold tracking-[0.16em] text-black/40 uppercase">
            What guides us
          </p>
          <h2
            id="about-priorities-heading"
            className="mt-3 text-[clamp(2.2rem,4.8vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.035em] text-foreground"
          >
            Our Core{" "}
            <span className="text-[var(--accent)]">Priorities</span>
          </h2>
          <p className="mt-5 text-[clamp(1rem,1.5vw,1.08rem)] leading-[1.72] text-black/55">
            At Rise With Tech, our priorities go beyond delivering digital
            services. We focus on creating technology, systems, and experiences
            that make businesses stronger, clearer, and better prepared for the
            future.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[1.35rem] lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {priorities.map((item, index) => (
            <article
              key={item.number}
              className={`group relative flex min-h-[220px] flex-col overflow-hidden rounded-[18px] border border-black/[0.07] bg-[#fafafa] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-[transform,box-shadow,border-color,background-color,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[rgba(255,97,73,0.22)] hover:bg-white hover:shadow-[0_16px_40px_rgba(255,97,73,0.08),0_4px_16px_rgba(0,0,0,0.04)] lg:min-h-[240px] lg:p-[1.65rem] ${revealClass(revealed)}`}
              style={{ transitionDelay: `${revealed ? 120 + index * 80 : 0}ms` }}
            >
              <div
                className="absolute top-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] to-[rgba(255,97,73,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                aria-hidden
              />

              <div className="mb-5 flex items-start justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(255,97,73,0.1)] text-[var(--accent)] transition-[transform,background-color,color] duration-400 group-hover:scale-[1.04] group-hover:bg-[var(--accent)] group-hover:text-white">
                  {item.icon}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.12em] text-black/30 transition-colors duration-400 group-hover:text-[var(--accent)]">
                  {item.number}
                </span>
              </div>

              <h3 className="text-[clamp(1.05rem,1.5vw,1.15rem)] leading-[1.3] font-semibold tracking-[-0.02em] text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-[clamp(0.92rem,1.2vw,0.98rem)] leading-[1.68] text-black/55">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
