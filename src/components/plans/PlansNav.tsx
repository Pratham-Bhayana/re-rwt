"use client";

import { useEffect, useRef, useState } from "react";
import { pricingCategories } from "@/data/plans";

export default function PlansNav() {
  const [activeId, setActiveId] = useState(pricingCategories[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = pricingCategories
      .map((category) => document.getElementById(`plans-${category.id}`))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id.replace("plans-", ""));
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const activeButton = nav.querySelector<HTMLButtonElement>(
      `[data-plan-id="${activeId}"]`,
    );
    if (!activeButton) return;

    const navRect = nav.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();

    if (buttonRect.left < navRect.left || buttonRect.right > navRect.right) {
      activeButton.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeId]);

  const scrollToCategory = (id: string) => {
    const section = document.getElementById(`plans-${id}`);
    if (!section) return;

    const top = section.getBoundingClientRect().top + window.scrollY - 148;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className="plans-nav sticky top-[82px] z-40 border-b border-black/[0.06] bg-[rgba(247,247,247,0.88)] backdrop-blur-md"
      aria-label="Pricing categories"
    >
      <div className="mx-auto flex w-full max-w-[1280px] gap-2 overflow-x-auto px-5 py-3 md:px-8 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {pricingCategories.map((category) => {
          const isActive = activeId === category.id;

          return (
            <button
              key={category.id}
              type="button"
              data-plan-id={category.id}
              onClick={() => scrollToCategory(category.id)}
              className={`plans-nav-pill shrink-0${isActive ? " is-active" : ""}`}
              aria-current={isActive ? "true" : undefined}
            >
              <span className="plans-nav-pill-number">{category.number}</span>
              {category.title}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
