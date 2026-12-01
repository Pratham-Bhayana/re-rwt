"use client";

import Image from "next/image";
import Link from "next/link";
import { useSectionReveal } from "@/hooks/useSectionReveal";

const specialities = [
  {
    title: "FinTech",
    image: "/card1.png",
    href: "/services/fintech-platforms",
  },
  {
    title: "EdTech",
    image: "/card2.png",
    href: "/services",
  },
  {
    title: "HealthTech (MedTech)",
    image: "/card3.png",
    href: "/services/ai-solutions-automation",
  },
  {
    title: "E-commerce",
    image: "/card4.png",
    href: "/services/website-design-development",
  },
  {
    title: "Retail",
    image: "/card5.png",
    href: "/services/custom-software-development",
  },
  {
    title: "SaaS Products",
    image: "/ecom.png",
    href: "/services/custom-software-development",
  },
];

function cardRevealVariant(index: number) {
  const column = index % 3;
  if (column === 0) return "specialities-reveal-card--left";
  if (column === 1) return "specialities-reveal-card--center";
  return "specialities-reveal-card--right";
}

export default function SpecialitiesSection() {
  const { ref, revealed } = useSectionReveal();

  return (
    <section
      ref={ref}
      id="services"
      className={`specialities-section bg-white py-20 md:py-24 lg:py-28${revealed ? " specialities-section--revealed" : ""}`}
      aria-labelledby="specialities-heading"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 md:px-8 lg:px-10">
        <div className="specialities-header">
          <p className="specialities-eyebrow specialities-reveal specialities-reveal-eyebrow">
            Our Specialities
          </p>
          <h2
            id="specialities-heading"
            className="specialities-reveal specialities-reveal-heading mx-auto mt-5 max-w-[34rem] text-center text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-foreground"
          >
            Every touchpoint, crafted to convert
          </h2>
          <p className="specialities-reveal specialities-reveal-body mx-auto mt-6 max-w-[32rem] text-center text-[17px] leading-[1.65] font-normal text-[var(--muted)]">
            From FinTech and HealthTech to ecommerce and SaaS — we build digital
            products for industries across India.
          </p>
        </div>

        <div className="specialities-cards-grid">
          {specialities.map((item, index) => (
            <article
              key={item.title}
              className={`specialities-card specialities-reveal specialities-reveal-card ${cardRevealVariant(index)} group`}
              style={
                revealed
                  ? { animationDelay: `${0.3 + index * 0.1}s` }
                  : undefined
              }
            >
              <Link href={item.href} className="specialities-card-inner block">
                <div className="specialities-card-header">
                  <h3>{item.title}</h3>
                </div>
                <div className="specialities-card-visual">
                  <div className="specialities-ribbed" aria-hidden />
                  <div className="specialities-card-image-wrap">
                    <Image
                      src={item.image}
                      alt={`${item.title} digital solutions by Rise With Tech`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="specialities-card-image object-cover"
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
