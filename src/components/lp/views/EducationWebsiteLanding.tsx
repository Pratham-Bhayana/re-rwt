"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import {
  eduFaqs,
  eduFeatures,
  eduFilters,
  eduHeroChips,
  eduImages,
  eduImpact,
  eduMilestones,
  eduPageTypes,
  eduTestimonials,
  eduTheme,
  eduTrusted,
  educationWebsiteSeo,
  eduDirectory,
} from "@/data/seo-education-website";
import Ico from "../Ico";
import { getGsapAsync } from "../gsap";

function EduImage({
  src,
  alt,
  className = "",
  ratio = "aspect-[4/3]",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative ${ratio} w-full overflow-hidden rounded-[24px] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 560px"
        className="object-cover"
      />
    </div>
  );
}

const toneBg = {
  lavender: "bg-[#EDE9FE]",
  peach: "bg-[#FDE8D8]",
  mint: "bg-[#D8F3E8]",
  sky: "bg-[#DBEAFE]",
};

export default function EducationWebsiteLanding() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap }) => {
      if (cancelled) return;

      const ctx = gsap.context(() => {
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const hero = gsap.timeline({ defaults: { ease: "expo.out" } });
          hero
            .from("[data-edu-crumb]", { y: 16, autoAlpha: 0, duration: 0.55 })
            .from("[data-edu-eyebrow]", { y: 18, autoAlpha: 0, duration: 0.6 }, 0.05)
            .from("[data-edu-title]", { y: 42, autoAlpha: 0, duration: 0.95 }, 0.1)
            .from("[data-edu-lead]", { y: 24, autoAlpha: 0, duration: 0.75 }, 0.22)
            .from("[data-edu-cta]", { y: 18, autoAlpha: 0, stagger: 0.08, duration: 0.65 }, 0.32)
            .from("[data-edu-trust]", { y: 14, autoAlpha: 0, duration: 0.55 }, 0.42)
            .from(
              "[data-edu-hero-visual]",
              { y: 36, autoAlpha: 0, scale: 0.96, duration: 1 },
              0.18,
            )
            .from(
              "[data-edu-chip]",
              { y: 18, autoAlpha: 0, scale: 0.85, stagger: 0.06, duration: 0.55 },
              0.45,
            );

          // Soft float on hero chips
          gsap.utils.toArray<HTMLElement>("[data-edu-chip]").forEach((chip, i) => {
            gsap.to(chip, {
              y: i % 2 === 0 ? -6 : 6,
              duration: 2.2 + (i % 3) * 0.35,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              delay: 1.1 + i * 0.08,
            });
          });

          // Impact cards scrub
          gsap.fromTo(
            "[data-edu-impact]",
            { y: 70, autoAlpha: 0, rotateX: -10, scale: 0.94 },
            {
              y: 0,
              autoAlpha: 1,
              rotateX: 0,
              scale: 1,
              stagger: 0.12,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-edu-impact-wrap]",
                start: "top 85%",
                end: "top 48%",
                scrub: 1.1,
              },
            },
          );

          // Catalogue filters + cards
          gsap.from("[data-edu-filter]", {
            y: 16,
            autoAlpha: 0,
            stagger: 0.04,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: { trigger: "[data-edu-catalog]", start: "top 78%" },
          });

          gsap.fromTo(
            "[data-edu-page-card]",
            { y: 56, autoAlpha: 0, scale: 0.96 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-edu-catalog]",
                start: "top 80%",
                end: "top 40%",
                scrub: 1,
              },
            },
          );

          // Feature rows
          gsap.utils.toArray<HTMLElement>("[data-edu-feature]").forEach((row, i) => {
            const fromX = i % 2 === 0 ? -40 : 40;
            gsap.from(row.children, {
              x: (idx: number) => (idx === 0 ? fromX : -fromX),
              y: 28,
              autoAlpha: 0,
              stagger: 0.12,
              duration: 0.95,
              ease: "expo.out",
              scrollTrigger: { trigger: row, start: "top 78%" },
            });
          });

          // Milestones punch
          gsap.from("[data-edu-mile]", {
            y: 48,
            autoAlpha: 0,
            scale: 0.94,
            stagger: 0.12,
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-edu-mile-wrap]", start: "top 80%" },
          });

          // Testimonials
          gsap.fromTo(
            "[data-edu-quote]",
            { y: 48, autoAlpha: 0, rotateX: -6 },
            {
              y: 0,
              autoAlpha: 1,
              rotateX: 0,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-edu-quotes]",
                start: "top 82%",
                end: "top 50%",
                scrub: 1,
              },
            },
          );

          // FAQ
          gsap.from("[data-edu-faq]", {
            y: 26,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.7,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-edu-faq-wrap]", start: "top 80%" },
          });

          // Final CTA bloom
          gsap.from("[data-edu-final]", {
            y: 50,
            autoAlpha: 0,
            scale: 0.97,
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-edu-final]", start: "top 82%" },
          });

          // Section heads
          gsap.utils.toArray<HTMLElement>("[data-edu-head]").forEach((head) => {
            gsap.from(head, {
              y: 32,
              autoAlpha: 0,
              duration: 0.85,
              ease: "expo.out",
              scrollTrigger: { trigger: head, start: "top 88%" },
            });
          });
        });
      }, el);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <>
      <Header />
      <main
        ref={root}
        className="overflow-x-hidden bg-white text-[#0F0F12] antialiased"
        style={
          {
            fontFamily: "var(--font-jakarta), var(--font-geist), system-ui, sans-serif",
            ["--edu-purple"]: eduTheme.purple,
          } as CSSProperties
        }
      >
        {/* Hero — Omekaa split */}
        <section className="relative px-5 pt-[108px] pb-16 md:px-8 md:pt-[120px] md:pb-24">
          <div className="mx-auto max-w-[1120px]">
            <div data-edu-crumb className="mb-8">
              <Breadcrumbs
                items={[
                  { name: "Home", href: "/" },
                  { name: "Services", href: "/services" },
                  { name: "Websites", href: "/services/website-design-development" },
                  { name: "Education", href: "/services/websites/education" },
                ]}
              />
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
              <div>
                <p data-edu-eyebrow className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#5B5B66]">
                  <span className="flex -space-x-2">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="inline-block h-7 w-7 rounded-full border-2 border-white bg-[#EDE9FE]"
                        aria-hidden
                      />
                    ))}
                  </span>
                  Built for schools, institutes &amp; EdTech
                </p>

                <h1
                  data-edu-title
                  className="mt-5 text-[clamp(2.4rem,5.8vw,3.85rem)] leading-[1.05] font-bold tracking-[-0.045em] text-[#0F0F12]"
                >
                  {educationWebsiteSeo.h1}
                </h1>
                <p data-edu-lead className="mt-5 max-w-[34rem] text-[1.05rem] leading-[1.7] text-[#5B5B66]">
                  {educationWebsiteSeo.lead}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    data-edu-cta
                    href="/contact?topic=Education%20Website%20Development"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#6D28D9] px-7 text-[14px] font-semibold text-white shadow-[0_14px_32px_-14px_rgba(109,40,217,0.65)] transition-transform hover:-translate-y-0.5"
                  >
                    Get your education website
                    <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                  <Link
                    data-edu-cta
                    href="/plans#websites"
                    className="text-[14px] font-semibold text-[#0F0F12] underline-offset-4 hover:underline"
                  >
                    See website plans
                  </Link>
                </div>

                <div data-edu-trust className="mt-12">
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-[#8B8B96] uppercase">
                    Built for teams shipping
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                    {eduTrusted.slice(0, 4).map((t) => (
                      <li key={t} className="text-[13px] font-semibold text-[#5B5B66]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div data-edu-hero-visual className="relative">
                <div className="relative overflow-hidden rounded-[28px] bg-[#EDE9FE] p-3 md:p-4">
                  <EduImage
                    src={eduImages.hero}
                    alt="Student with notebooks for education website hero"
                    ratio="aspect-[5/4]"
                    className="rounded-[22px]"
                    priority
                  />

                  {/* Floating chips like reference */}
                  <ul className="pointer-events-none absolute inset-0" aria-hidden>
                    {eduHeroChips.map((chip, i) => {
                      const pos = [
                        "left-3 top-[12%]",
                        "right-3 top-[22%]",
                        "left-4 top-[48%]",
                        "right-2 top-[55%]",
                        "left-6 bottom-[18%]",
                        "right-5 bottom-[12%]",
                      ][i];
                      return (
                        <li
                          key={chip}
                          data-edu-chip
                          className={`absolute ${pos} rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0F0F12] shadow-[0_10px_24px_-12px_rgba(15,15,18,0.35)]`}
                        >
                          {chip}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact cards */}
        <section data-edu-section className="px-5 py-16 md:px-8 md:py-20" style={{ perspective: "1200px" }}>
          <div className="mx-auto max-w-[1120px]">
            <h2
              data-edu-head
              className="max-w-[640px] text-[clamp(1.85rem,4vw,2.75rem)] font-bold tracking-[-0.04em]"
            >
              Global impact energy. Local admissions clarity.
            </h2>
            <div data-edu-impact-wrap className="mt-10 grid gap-4 md:grid-cols-3">
              {eduImpact.map((card) => (
                <article
                  key={card.label}
                  data-edu-impact
                  className={`flex flex-col overflow-hidden rounded-[28px] ${toneBg[card.tone]} p-5`}
                >
                  <p className="text-[clamp(2.4rem,5vw,3.2rem)] font-bold tracking-[-0.05em] text-[#0F0F12]">
                    {card.value}
                  </p>
                  <p className="mt-2 text-[15px] font-semibold text-[#0F0F12]">{card.label}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {card.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-[#5B5B66]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <EduImage src={card.image} alt={card.label} ratio="aspect-[16/10]" className="rounded-[20px]" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Page / “course” catalogue pattern */}
        <section data-edu-catalog data-edu-section className="bg-[#FAFAFB] px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <h2
              data-edu-head
              className="max-w-[720px] text-[clamp(1.85rem,4vw,2.75rem)] font-bold tracking-[-0.04em]"
            >
              Designed for experts. Trusted by learners&apos; parents.
            </h2>
            <p data-edu-head className="mt-3 max-w-[540px] text-[15px] leading-[1.65] text-[#5B5B66]">
              Page types education brands need — structured like a product catalogue so buyers scan fast and enquire sooner.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {eduFilters.map((f, i) => (
                <span
                  key={f}
                  data-edu-filter
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold ${
                    i === 0 ? "bg-[#6D28D9] text-white" : "bg-white text-[#5B5B66] ring-1 ring-black/[0.06]"
                  }`}
                >
                  {f}
                </span>
              ))}
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {eduPageTypes.map((p) => (
                <li
                  key={p.title}
                  data-edu-page-card
                  className="overflow-hidden rounded-[24px] bg-white shadow-[0_16px_40px_-28px_rgba(15,15,18,0.35)] ring-1 ring-black/[0.05]"
                >
                  <EduImage src={p.image} alt={p.title} ratio="aspect-[16/10]" className="rounded-none" />
                  <div className="p-4">
                    <span className="rounded-full bg-[#EDE9FE] px-2.5 py-1 text-[11px] font-semibold text-[#6D28D9]">
                      {p.cat}
                    </span>
                    <h3 className="mt-3 text-[1.05rem] font-bold tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-1 text-[13px] text-[#5B5B66]">{p.meta}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-[13px] font-semibold text-[#0F0F12]">{p.price}</p>
                      <span className="text-[12px] font-medium text-[#6D28D9]">In scope</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Features alternating */}
        <section data-edu-section className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <h2
              data-edu-head
              className="max-w-[720px] text-[clamp(1.85rem,4vw,2.75rem)] font-bold tracking-[-0.04em]"
            >
              Interactive features to reinforce your brand story
            </h2>

            <div className="mt-14 space-y-16">
              {eduFeatures.map((f, i) => (
                <div
                  key={f.title}
                  data-edu-feature
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
                >
                  <EduImage
                    src={i === 0 ? eduImages.featureMentors : eduImages.featureProgress}
                    alt={i === 0 ? "Student learning with mentor support" : "Learner tracking progress on tablet"}
                    ratio="aspect-[5/4]"
                  />
                  <div>
                    <h3 className="text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-[-0.035em]">{f.title}</h3>
                    <p className="mt-4 text-[15px] leading-[1.7] text-[#5B5B66]">{f.text}</p>
                    <ul className="mt-8 grid grid-cols-2 gap-4">
                      {f.stats.map((s) => (
                        <li key={s.k} className="rounded-[18px] bg-[#FAFAFB] p-4 ring-1 ring-black/[0.04]">
                          <p className="text-[12px] font-semibold text-[#6D28D9]">{s.k}</p>
                          <p className="mt-1 text-[14px] font-bold text-[#0F0F12]">{s.v}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section data-edu-section className="px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <h2
              data-edu-head
              className="max-w-[640px] text-[clamp(1.85rem,4vw,2.75rem)] font-bold tracking-[-0.04em]"
            >
              Breaking brochure sites. Reaching real enquiries.
            </h2>
            <div data-edu-mile-wrap className="mt-10 grid gap-4 md:grid-cols-2">
              {eduMilestones.map((m) => (
                <article
                  key={m.value}
                  data-edu-mile
                  className={`rounded-[28px] ${toneBg[m.tone]} p-8 md:p-10`}
                >
                  <p className="text-[clamp(2.2rem,5vw,3.2rem)] font-bold tracking-[-0.05em]">{m.value}</p>
                  <p className="mt-3 max-w-[28rem] text-[15px] leading-[1.65] text-[#5B5B66]">{m.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section data-edu-section className="bg-[#FAFAFB] px-5 py-16 md:px-8 md:py-24" style={{ perspective: "1200px" }}>
          <div className="mx-auto max-w-[1120px]">
            <h2
              data-edu-head
              className="max-w-[640px] text-[clamp(1.85rem,4vw,2.75rem)] font-bold tracking-[-0.04em]"
            >
              Hear directly from education teams
            </h2>
            <ul data-edu-quotes className="mt-10 grid gap-4 sm:grid-cols-2">
              {eduTestimonials.map((t) => (
                <li
                  key={t.title}
                  data-edu-quote
                  className="rounded-[24px] bg-white p-6 shadow-[0_16px_40px_-28px_rgba(15,15,18,0.3)] ring-1 ring-black/[0.05]"
                >
                  <p className="text-[13px] font-semibold tracking-[0.04em] text-[#6D28D9]">★★★★★</p>
                  <h3 className="mt-3 text-[1.1rem] font-bold tracking-[-0.02em]">{t.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#5B5B66]">{t.quote}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE9FE] text-[13px] font-bold text-[#6D28D9]">
                      {t.name.slice(0, 1)}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold">{t.name}</p>
                      <p className="text-[12px] text-[#8B8B96]">{t.role}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section data-edu-section className="px-5 py-16 md:px-8 md:py-20">
          <div data-edu-faq-wrap className="mx-auto max-w-[720px]">
            <h2 data-edu-head className="text-center text-[clamp(1.85rem,4vw,2.5rem)] font-bold tracking-[-0.04em]">
              Education website FAQs
            </h2>
            <ul className="mt-10 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {eduFaqs.map((f) => (
                <li key={f.q} data-edu-faq className="py-6">
                  <h3 className="text-[1.05rem] font-bold tracking-[-0.02em]">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-[#5B5B66]">{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA — purple gradient band */}
        <section data-edu-section className="px-5 pb-8 md:px-8">
          <div
            data-edu-final
            className="relative mx-auto flex max-w-[1120px] flex-col overflow-hidden rounded-[32px] px-6 py-12 text-white md:flex-row md:items-center md:justify-between md:px-10 md:py-14"
            style={{
              background: "linear-gradient(120deg, #6D28D9 0%, #7C3AED 45%, #4F46E5 100%)",
            }}
          >
            <div className="relative z-[1] max-w-[480px]">
              <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold tracking-[-0.04em]">
                Start your education website today
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/85">
                Schools, coaching brands and EdTech — one Delhi team for design, build and SEO-ready structure.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact?topic=Education%20Website%20Development"
                  className="inline-flex h-11 items-center rounded-full bg-[#0F0F12] px-6 text-[14px] font-semibold text-white"
                >
                  Start learning journey — book a call
                </Link>
                <Link
                  href="/services/website-design-development#website-types"
                  className="inline-flex h-11 items-center rounded-full bg-white/15 px-6 text-[14px] font-semibold text-white ring-1 ring-white/30"
                >
                  All website types
                </Link>
              </div>
            </div>
            <div className="relative z-[1] mt-8 w-full max-w-[340px] md:mt-0">
              <EduImage
                src={eduImages.cta}
                alt="Students ready to start their education journey"
                ratio="aspect-[5/4]"
                className="rounded-[22px] ring-1 ring-white/20"
              />
            </div>
          </div>
        </section>

        {/* Directory */}
        <section className="border-t border-black/[0.06] bg-white px-5 py-14 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-[1120px] gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-black/[0.06]">
            {Object.entries(eduDirectory).map(([title, links]) => (
              <div key={title} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="text-[13px] font-bold tracking-[-0.01em]">{title}</p>
                <ul className="mt-3 space-y-2">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[13px] font-medium text-[#5B5B66] transition-colors hover:text-[#6D28D9]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
