"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import {
  saasCategories,
  saasCreation,
  saasDirectory,
  saasFaqs,
  saasJourneys,
  saasShowcase,
  saasStats,
  saasTestimonials,
  saasTrusted,
  saasWebsiteSeo,
} from "@/data/seo-saas-website";
import Ico from "../Ico";
import { getGsapAsync } from "../gsap";
import DemoPreviewCard from "./DemoPreviewCard";

export default function SaasWebsiteLanding() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap }) => {
      if (cancelled) return;

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          // Hero entrance
          const hero = gsap.timeline({ defaults: { ease: "expo.out" } });
          hero
            .from("[data-saas-hero-crumb]", { y: 16, autoAlpha: 0, duration: 0.6 })
            .from("[data-saas-hero-icon]", { scale: 0.6, autoAlpha: 0, duration: 0.7 }, 0.05)
            .from("[data-saas-hero-title]", { y: 40, autoAlpha: 0, duration: 0.95 }, 0.1)
            .from("[data-saas-hero-lead]", { y: 24, autoAlpha: 0, duration: 0.75 }, 0.22)
            .from("[data-saas-hero-cta]", { y: 18, autoAlpha: 0, stagger: 0.08, duration: 0.65 }, 0.32)
            .from("[data-saas-trust]", { y: 14, autoAlpha: 0, stagger: 0.04, duration: 0.5 }, 0.45);

          // Infinite trust marquee feel via x loop
          const trustTrack = el.querySelector<HTMLElement>("[data-saas-marquee]");
          if (trustTrack) {
            const width = trustTrack.scrollWidth / 2;
            gsap.to(trustTrack, {
              x: -width,
              duration: 28,
              ease: "none",
              repeat: -1,
            });
          }

          // Section heads
          gsap.utils.toArray<HTMLElement>("[data-saas-section]").forEach((section) => {
            const head = section.querySelectorAll("[data-saas-head]");
            const cards = section.querySelectorAll("[data-saas-card]");
            const lines = section.querySelectorAll("[data-saas-line]");

            if (head.length) {
              gsap.from(head, {
                y: 36,
                autoAlpha: 0,
                stagger: 0.08,
                duration: 0.9,
                ease: "expo.out",
                scrollTrigger: { trigger: section, start: "top 78%" },
              });
            }

            if (cards.length) {
              gsap.fromTo(
                cards,
                { y: 64, autoAlpha: 0, rotateX: -8, scale: 0.96 },
                {
                  y: 0,
                  autoAlpha: 1,
                  rotateX: 0,
                  scale: 1,
                  stagger: 0.1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    end: "top 45%",
                    scrub: 1.1,
                  },
                },
              );
            }

            if (lines.length) {
              gsap.from(lines, {
                y: 18,
                autoAlpha: 0,
                stagger: 0.03,
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: { trigger: section, start: "top 70%" },
              });
            }
          });

          // Stats punch
          gsap.utils.toArray<HTMLElement>("[data-saas-stat]").forEach((stat) => {
            gsap.from(stat, {
              y: 50,
              autoAlpha: 0,
              scale: 0.92,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: stat, start: "top 85%" },
            });
          });

          // Horizontal showcase scrub
          const rail = el.querySelector<HTMLElement>("[data-saas-rail]");
          if (rail) {
            gsap.fromTo(
              rail,
              { x: 40 },
              {
                x: () => Math.min(0, window.innerWidth - rail.scrollWidth - 48),
                ease: "none",
                scrollTrigger: {
                  trigger: rail.parentElement,
                  start: "top 70%",
                  end: "+=55%",
                  scrub: 1,
                },
              },
            );
          }

          // FAQ accordion-ish rise
          gsap.from("[data-saas-faq]", {
            y: 28,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-saas-faq-wrap]", start: "top 80%" },
          });

          // Final CTA bloom
          gsap.from("[data-saas-final] > *", {
            y: 30,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-saas-final]", start: "top 75%" },
          });

          // Dark band
          gsap.from("[data-saas-dark]", {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-saas-dark]", start: "top 85%" },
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

  const tones: Array<"light" | "dark" | "soft"> = ["light", "dark", "soft"];

  return (
    <>
      <Header />
      <main
        ref={root}
        className="overflow-x-hidden bg-[#f7f7f8] text-[#0a0a0c] antialiased [font-family:var(--font-geist),system-ui,sans-serif] [perspective:1400px]"
      >
        {/* Hero */}
        <section className="relative px-5 pt-[120px] pb-16 md:px-8 md:pt-[136px] md:pb-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-10%,rgba(24,24,27,0.06),transparent_55%)]" />
          <div className="relative mx-auto max-w-[920px] text-center">
            <div data-saas-hero-crumb className="mb-8 flex justify-center">
              <Breadcrumbs
                items={[
                  { name: "Home", href: "/" },
                  { name: "Services", href: "/services" },
                  { name: "Websites", href: "/services/website-design-development" },
                  { name: "SaaS", href: "/services/websites/saas" },
                ]}
              />
            </div>

            <span
              data-saas-hero-icon
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#18181b] text-white shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/10"
            >
              <Ico name="layers" className="h-6 w-6" strokeWidth={1.6} />
            </span>

            <h1
              data-saas-hero-title
              className="mt-7 text-[clamp(2.5rem,6.5vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-[#09090b]"
            >
              SaaS website development{" "}
              <span className="text-[#71717a]">that sells your product.</span>
            </h1>
            <p
              data-saas-hero-lead
              className="mx-auto mt-5 max-w-[640px] text-[1.08rem] leading-[1.7] text-[#3f3f46] md:text-[1.15rem]"
            >
              {saasWebsiteSeo.lead}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                data-saas-hero-cta
                href="/contact?topic=SaaS%20Website%20Development"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#0a0a0c] px-7 text-[14px] font-semibold text-white shadow-[0_16px_36px_-18px_rgba(0,0,0,0.55)] transition-transform hover:-translate-y-0.5"
              >
                Get your SaaS website
              </Link>
              <Link
                data-saas-hero-cta
                href="/plans#websites"
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white px-6 text-[14px] font-semibold text-[#0a0a0c] transition-colors hover:bg-[#f4f4f5]"
              >
                See our plans
                <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>
          </div>

          <div className="relative mt-14 overflow-hidden">
            <p className="mb-4 text-center text-[12px] font-semibold tracking-[0.14em] text-[#71717a] uppercase">
              Built for teams shipping
            </p>
            <div className="mask-[linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] overflow-hidden">
              <ul data-saas-marquee className="flex w-max gap-3 pr-3">
                {[...saasTrusted, ...saasTrusted].map((t, i) => (
                  <li
                    key={`${t}-${i}`}
                    data-saas-trust
                    className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#0a0a0c] shadow-sm ring-1 ring-black/[0.06]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Library shell */}
        <section data-saas-section className="px-5 pb-20 md:px-8">
          <div
            data-saas-card
            className="mx-auto max-w-[1120px] overflow-hidden rounded-[32px] bg-[#0a0a0c] p-4 text-white shadow-[0_40px_80px_-40px_rgba(10,10,20,0.65)] md:p-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 rounded-full bg-white/10 p-1 ring-1 ring-white/10">
                <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0a0a0c]">Sites</span>
                <span className="px-3 py-1.5 text-[12px] font-medium text-white/55">Pages</span>
              </div>
              <p className="text-[12px] text-white/45">SaaS website patterns · Rise With Tech</p>
            </div>

            <div className="grid gap-8 rounded-[24px] bg-white p-5 text-[#0a0a0c] md:grid-cols-4 md:p-7">
              {(
                [
                  ["Pages", saasCategories.pages],
                  ["Screens", saasCategories.screens],
                  ["UI elements", saasCategories.elements],
                  ["Flows", saasCategories.flows],
                ] as const
              ).map(([title, items]) => (
                <div key={title}>
                  <p data-saas-head className="text-[12px] font-bold tracking-[-0.01em] text-[#0a0a0c]">
                    {title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {items.map((item) => (
                      <li key={item} data-saas-line className="text-[13px] font-medium text-[#52525b]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {saasShowcase.slice(0, 3).map((s, i) => (
                <DemoPreviewCard key={s.label} label={s.label} title={s.title} tone={tones[i]} delay={i * 0.55} />
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section data-saas-section className="relative px-5 py-20 md:px-8 md:py-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(24,24,27,0.04),transparent_70%)]" />
          <div className="relative mx-auto max-w-[900px] text-center">
            <p data-saas-head className="text-[1.15rem] font-medium text-[#52525b]">
              A growing standard for SaaS brands in India
            </p>
            <ul className="mt-10 space-y-8">
              {saasStats.map((s) => (
                <li key={s.label} data-saas-stat>
                  <p className="text-[clamp(2.8rem,8vw,5rem)] leading-none font-semibold tracking-[-0.06em]">
                    {s.value}
                  </p>
                  <p className="mt-3 text-[15px] font-medium text-[#71717a]">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pattern finder */}
        <section data-saas-section className="px-5 pb-16 md:px-8 md:pb-24">
          <div className="mx-auto max-w-[920px] text-center">
            <h2 data-saas-head className="text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-[-0.045em]">
              Find the SaaS pages that matter.
            </h2>
            <div data-saas-head className="mx-auto mt-7 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-[#ececef] p-1">
              {["Home", "Pricing", "Features", "Docs"].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold ${i === 0 ? "bg-[#0a0a0c] text-white" : "text-[#52525b]"}`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 overflow-hidden">
            <div data-saas-rail className="flex w-max gap-4 px-5 md:px-8">
              {saasShowcase.map((s, i) => (
                <div key={s.label} className="w-[280px] shrink-0 sm:w-[320px]">
                  <p className="mb-2 text-[12px] font-semibold text-[#71717a]">{s.label}</p>
                  <DemoPreviewCard label="New" title={s.title} tone={tones[i % 3]} delay={0.3 + i * 0.4} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Journeys */}
        <section data-saas-section className="px-5 py-16 md:px-8 md:py-24">
          <h2 data-saas-head className="mx-auto max-w-[720px] text-center text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-[-0.045em]">
            From first visit to booked demo.
          </h2>
          <div className="mx-auto mt-12 grid max-w-[1040px] gap-5 md:grid-cols-2">
            {saasJourneys.map((j, i) => (
              <article key={j.title}>
                <DemoPreviewCard
                  label={i === 0 ? "Visit" : "Convert"}
                  title={j.title}
                  tone={i === 0 ? "dark" : "soft"}
                  delay={0.45 + i * 0.65}
                />
                <h3 className="mt-4 text-[1.15rem] font-semibold tracking-[-0.02em]">{j.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#52525b]">{j.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Creation */}
        <section data-saas-section className="bg-white px-5 py-16 md:px-8 md:py-24">
          <h2 data-saas-head className="mx-auto max-w-[720px] text-center text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-[-0.045em]">
            From brief to a site that sells.
          </h2>
          <div className="mx-auto mt-12 grid max-w-[1040px] gap-5 sm:grid-cols-3">
            {saasCreation.map((c, i) => (
              <article key={c.title} data-saas-card>
                <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[24px] bg-[#111113]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_55%)]" />
                  <span className="relative rounded-2xl bg-white px-4 py-3 text-[12px] font-bold tracking-[-0.01em] text-[#0a0a0c]">
                    0{i + 1} · {c.title}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#52525b]">{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section data-saas-section className="px-5 py-16 md:px-8 md:py-24">
          <h2 data-saas-head className="mx-auto max-w-[720px] text-center text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-[-0.045em]">
            What teams say after launch.
          </h2>
          <ul className="mx-auto mt-12 columns-1 gap-4 sm:columns-2 lg:columns-4">
            {saasTestimonials.map((t) => (
              <li
                key={t.name}
                data-saas-card
                className="mb-4 break-inside-avoid rounded-[22px] bg-white p-5 shadow-[0_18px_40px_-28px_rgba(10,10,20,0.28)] ring-1 ring-black/[0.06]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18181b] text-[13px] font-bold text-white">
                    {t.name.slice(0, 1)}
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold">{t.name}</p>
                    <p className="text-[12px] text-[#71717a]">{t.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-[14px] leading-[1.65] text-[#3f3f46]">{t.quote}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section data-saas-section className="px-5 py-16 md:px-8 md:py-20">
          <div data-saas-faq-wrap className="mx-auto max-w-[720px]">
            <h2 data-saas-head className="text-center text-[clamp(1.9rem,4vw,2.6rem)] font-semibold tracking-[-0.045em]">
              SaaS website FAQs
            </h2>
            <ul className="mt-10 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {saasFaqs.map((f) => (
                <li key={f.q} data-saas-faq className="py-6">
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-[#52525b]">{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA */}
        <section data-saas-final className="relative px-5 py-20 md:px-8 md:py-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(24,24,27,0.05),transparent_70%)]" />
          <div className="relative mx-auto max-w-[720px] text-center">
            <h2 className="text-[clamp(2.1rem,5vw,3.4rem)] font-semibold tracking-[-0.05em]">
              Never ship a weak SaaS site again.
            </h2>
            <p className="mx-auto mt-4 max-w-[520px] text-[1.08rem] leading-[1.7] text-[#3f3f46]">
              Tell us about your product. We&apos;ll map the pages, design the story and build a site that earns demos — Delhi team, delivery across India.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact?topic=SaaS%20Website%20Development"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#18181b] px-7 text-[14px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] transition-transform hover:-translate-y-0.5"
              >
                Get your SaaS website
              </Link>
              <Link
                href="/services/website-design-development"
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white px-6 text-[14px] font-semibold"
              >
                All website services
                <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </section>

        {/* Dark band */}
        <section data-saas-dark className="relative mx-5 mb-5 overflow-hidden rounded-[32px] bg-[#111113] px-6 py-12 text-white md:mx-8 md:px-10 md:py-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_0%,rgba(255,255,255,0.08),transparent_55%)]" />
          <div className="relative mx-auto flex max-w-[1040px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[440px]">
              <p className="text-[1.5rem] font-semibold tracking-[-0.03em]">Rise With Tech</p>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/60">
                Design better digital experiences for SaaS products — websites, apps and systems from one Delhi-based team.
              </p>
            </div>
            <div className="flex flex-wrap gap-10 text-[13px] text-white/70">
              <div>
                <p className="mb-2 font-semibold text-white">Explore</p>
                <ul className="space-y-1.5">
                  <li><Link href="/services" className="hover:text-white">Services</Link></li>
                  <li><Link href="/plans" className="hover:text-white">Plans</Link></li>
                  <li><Link href="/about" className="hover:text-white">About</Link></li>
                </ul>
              </div>
              <div>
                <p className="mb-2 font-semibold text-white">Contact</p>
                <ul className="space-y-1.5">
                  <li><Link href="/contact" className="hover:text-white">Book a call</Link></li>
                  <li>
                    <button type="button" className="hover:text-white" data-track="start-project" onClick={() => window.dispatchEvent(new CustomEvent("rwt:open-lead"))}>
                      Start a project
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Directory */}
        <section className="border-t border-black/[0.06] bg-white px-5 py-14 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-[1040px] gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-black/[0.06]">
            {Object.entries(saasDirectory).map(([title, links]) => (
              <div key={title} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="text-[13px] font-bold tracking-[-0.01em]">{title}</p>
                <ul className="mt-3 space-y-2">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[13px] font-medium text-[#52525b] transition-colors hover:text-[#18181b]">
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
