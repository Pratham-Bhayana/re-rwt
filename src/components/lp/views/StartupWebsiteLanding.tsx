"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import {
  startupDirectory,
  startupFaqs,
  startupImages,
  startupPosts,
  startupProcess,
  startupServices,
  startupSkills,
  startupStats,
  startupTags,
  startupTestimonials,
  startupTrusted,
  startupWebsiteSeo,
  startupWork,
} from "@/data/seo-startup-website";
import Ico from "../Ico";
import { getGsapAsync } from "../gsap";

function SuImage({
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
    <div
      className={`relative ${ratio} w-full overflow-hidden rounded-[22px] ring-1 ring-white/10 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 640px"
        className="object-cover"
      />
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-white/70 uppercase">
      <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" aria-hidden />
      {children}
    </span>
  );
}

export default function StartupWebsiteLanding() {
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
            .from("[data-su-crumb]", { y: 14, autoAlpha: 0, duration: 0.5 })
            .from("[data-su-proof]", { y: 18, autoAlpha: 0, duration: 0.55 }, 0.05)
            .from("[data-su-title]", { y: 44, autoAlpha: 0, duration: 0.95 }, 0.1)
            .from("[data-su-lead]", { y: 22, autoAlpha: 0, duration: 0.7 }, 0.22)
            .from("[data-su-cta]", { y: 18, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0.32)
            .from("[data-su-video]", { y: 40, autoAlpha: 0, scale: 0.97, duration: 0.95 }, 0.28);

          gsap.to("[data-su-beam]", {
            opacity: 0.55,
            duration: 2.4,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });

          const tags = el.querySelector<HTMLElement>("[data-su-marquee]");
          if (tags) {
            const w = tags.scrollWidth / 2;
            gsap.to(tags, { x: -w, duration: 32, ease: "none", repeat: -1 });
          }

          gsap.utils.toArray<HTMLElement>("[data-su-head]").forEach((h) => {
            gsap.from(h, {
              y: 30,
              autoAlpha: 0,
              duration: 0.85,
              ease: "expo.out",
              scrollTrigger: { trigger: h, start: "top 88%" },
            });
          });

          gsap.fromTo(
            "[data-su-card]",
            { y: 56, autoAlpha: 0, scale: 0.96 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-su-services]",
                start: "top 82%",
                end: "top 45%",
                scrub: 1,
              },
            },
          );

          gsap.from("[data-su-step]", {
            x: -36,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-su-process]", start: "top 78%" },
          });

          gsap.fromTo(
            "[data-su-work]",
            { y: 40, autoAlpha: 0.35, scale: 0.92 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-su-work-wrap]",
                start: "top 80%",
                end: "top 50%",
                scrub: 1,
              },
            },
          );

          gsap.utils.toArray<HTMLElement>("[data-su-ring]").forEach((ring) => {
            const val = Number(ring.dataset.value || 96);
            gsap.fromTo(
              ring,
              { strokeDashoffset: 100 },
              {
                strokeDashoffset: 100 - val,
                duration: 1.4,
                ease: "power2.out",
                scrollTrigger: { trigger: ring, start: "top 85%" },
              },
            );
          });

          gsap.from("[data-su-quote]", {
            y: 28,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-su-quotes]", start: "top 80%" },
          });

          gsap.from("[data-su-faq]", {
            y: 24,
            autoAlpha: 0,
            stagger: 0.09,
            duration: 0.7,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-su-faq-wrap]", start: "top 80%" },
          });

          gsap.from("[data-su-final]", {
            y: 40,
            autoAlpha: 0,
            scale: 0.98,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-su-final]", start: "top 82%" },
          });

          gsap.to("[data-su-stamp]", {
            rotation: 360,
            duration: 28,
            ease: "none",
            repeat: -1,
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
        className="overflow-x-hidden bg-[#050505] text-white antialiased [font-family:var(--font-geist),system-ui,sans-serif]"
      >
        {/* Hero */}
        <section className="relative px-5 pt-[112px] pb-16 md:px-8 md:pt-[128px] md:pb-24">
          <div
            data-su-beam
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(163,230,53,0.18),transparent_55%),linear-gradient(135deg,transparent_40%,rgba(163,230,53,0.06)_50%,transparent_60%)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 opacity-[0.15] [background-image:linear-gradient(rgba(163,230,53,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(163,230,53,0.15)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000,transparent)]" />

          <div className="relative mx-auto max-w-[1080px] text-center">
            <div data-su-crumb className="mb-8 flex justify-center [&_a]:text-white/55 [&_span]:text-white/35">
              <Breadcrumbs
                items={[
                  { name: "Home", href: "/" },
                  { name: "Services", href: "/services" },
                  { name: "Websites", href: "/services/website-design-development" },
                  { name: "Startup", href: "/services/websites/startup" },
                ]}
              />
            </div>

            <div data-su-proof className="mb-6 flex flex-wrap items-center justify-center gap-3">
              <span className="flex -space-x-2">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="h-8 w-8 rounded-full border-2 border-[#050505] bg-white/15" aria-hidden />
                ))}
              </span>
              <span className="text-[13px] font-semibold text-[#A3E635]">★★★★★</span>
              <span className="text-[13px] font-medium text-white/65">Built for founders shipping fast</span>
            </div>

            <h1
              data-su-title
              className="mx-auto max-w-[900px] text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.05] font-semibold tracking-[-0.05em]"
            >
              Best software solution to drive{" "}
              <span className="text-[#A3E635]">business forward</span>
            </h1>
            <p data-su-lead className="mx-auto mt-5 max-w-[560px] text-[1.05rem] leading-[1.7] text-white/60">
              {startupWebsiteSeo.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                data-su-cta
                href="/contact?topic=Startup%20Website%20Development"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#A3E635] px-7 text-[14px] font-bold text-[#050505] shadow-[0_0_40px_-8px_rgba(163,230,53,0.65)] transition-transform hover:-translate-y-0.5"
              >
                Book a free demo
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#050505] text-[#A3E635]">
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
              </Link>
              <Link
                data-su-cta
                href="/plans#websites"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-[14px] font-semibold text-white"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A3E635]/20 text-[#A3E635]">
                  ▶
                </span>
                See works
              </Link>
            </div>

            <div data-su-video className="relative mx-auto mt-14 max-w-[860px]">
              <SuImage
                src={startupImages.hero}
                alt="Startup founders collaborating on product"
                ratio="aspect-[16/9]"
                className="rounded-[28px]"
                priority
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-4 py-2 text-[13px] font-bold text-[#050505] shadow-[0_12px_40px_-10px_rgba(163,230,53,0.8)]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#050505] text-[10px] text-[#A3E635]">
                    ▶
                  </span>
                  Play video
                </span>
              </div>
            </div>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[12px] font-semibold tracking-[0.08em] text-white/35 uppercase">
              {startupTrusted.slice(0, 5).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services */}
        <section data-su-services className="relative px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-center">
              <div data-su-head>
                <Badge>Solutions that drive success</Badge>
              </div>
              <h2 data-su-head className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-[-0.045em]">
                Smart services for <span className="text-[#A3E635]">digital growth</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-[1fr_0.85fr_1fr] md:items-stretch">
              <div className="space-y-4">
                {startupServices.slice(0, 2).map((s) => (
                  <article
                    key={s.title}
                    data-su-card
                    className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A3E635] text-[#050505]">
                      <Ico name="bolt" className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.02em]">{s.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-white/55">{s.text}</p>
                    <Link
                      href="/contact?topic=Startup%20Website%20Development"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#A3E635] px-3.5 py-1.5 text-[12px] font-bold text-[#050505]"
                    >
                      Read more <Ico name="arrow" className="h-3 w-3" strokeWidth={2.2} />
                    </Link>
                  </article>
                ))}
              </div>

              <div data-su-card className="relative min-h-[320px] overflow-hidden rounded-[24px] border border-[#A3E635]/40 p-2">
                <SuImage
                  src={startupImages.founder}
                  alt="Startup founder with product on phone"
                  ratio="aspect-[3/4]"
                  className="min-h-[300px] rounded-[18px] md:aspect-auto md:h-full md:min-h-[420px]"
                />
              </div>

              <div className="space-y-4">
                {startupServices.slice(2).map((s) => (
                  <article
                    key={s.title}
                    data-su-card
                    className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A3E635] text-[#050505]">
                      <Ico name="layers" className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.02em]">{s.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-white/55">{s.text}</p>
                    <Link
                      href="/contact?topic=Startup%20Website%20Development"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#A3E635] px-3.5 py-1.5 text-[12px] font-bold text-[#050505]"
                    >
                      Read more <Ico name="arrow" className="h-3 w-3" strokeWidth={2.2} />
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[22px] border border-white/10 bg-white/[0.03] px-5 py-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <span className="flex -space-x-2">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-8 w-8 rounded-full border-2 border-[#050505] bg-white/15" />
                  ))}
                </span>
                <p className="text-[13px] text-white/60">
                  Join over <span className="font-bold text-[#A3E635]">founders</span> shipping clearer sites
                </p>
              </div>
              <Link
                href="/contact?topic=Startup%20Website%20Development"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#A3E635] px-5 text-[13px] font-bold text-[#050505]"
              >
                Explore our solution <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        </section>

        {/* Process */}
        <section data-su-process className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div>
              <div data-su-head>
                <Badge>Built to work for you</Badge>
              </div>
              <h2 data-su-head className="mt-5 text-[clamp(1.9rem,4vw,2.9rem)] font-semibold tracking-[-0.045em]">
                Our process your <span className="text-[#A3E635]">solution</span>
              </h2>
              <ul className="mt-8 space-y-3">
                {startupProcess.map((p) => (
                  <li
                    key={p.title}
                    data-su-step
                    className="rounded-[18px] border border-l-[#A3E635] border-white/10 border-l-2 bg-white/[0.03] p-4"
                  >
                    <p className="text-[15px] font-semibold">{p.title}</p>
                    <p className="mt-1 text-[13px] leading-[1.6] text-white/55">{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-[#A3E635]/10 blur-3xl" aria-hidden />
              <SuImage
                src={startupImages.process}
                alt="Developer building startup software"
                ratio="aspect-[5/4]"
                className="relative rounded-[28px]"
              />
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-[1120px] overflow-hidden">
            <div data-su-marquee className="flex w-max gap-3">
              {[...startupTags, ...startupTags].map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap ${
                    t === "Automated workflows"
                      ? "bg-[#A3E635] text-[#050505]"
                      : "border border-white/10 bg-white/[0.04] text-white/70"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div data-su-head>
                  <Badge>Our work in action</Badge>
                </div>
                <h2 data-su-head className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)] font-semibold tracking-[-0.045em]">
                  Discover our <span className="text-[#A3E635]">recent</span> work
                </h2>
              </div>
              <Link
                href="/contact?topic=Startup%20Website%20Development"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#A3E635] px-5 text-[13px] font-bold text-[#050505]"
              >
                Explore our work
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#050505] text-[#A3E635]">
                  <Ico name="arrowUpRight" className="h-3 w-3" strokeWidth={2.2} />
                </span>
              </Link>
            </div>

            <div data-su-work-wrap className="mt-10 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none]">
              {startupWork.map((w, i) => (
                <article
                  key={w.title}
                  data-su-work
                  className={`relative w-[220px] shrink-0 overflow-hidden rounded-[22px] sm:w-[240px] ${
                    i === 1 ? "ring-2 ring-[#A3E635]" : "ring-1 ring-white/10"
                  }`}
                >
                  <SuImage src={w.image} alt={w.title} ratio="aspect-[3/4]" className="rounded-[22px]" />
                  <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white p-3 text-[#050505]">
                    <p className="text-[10px] font-bold tracking-[0.08em] uppercase">{w.cat}</p>
                    <p className="mt-1 text-[13px] font-bold tracking-[-0.02em]">{w.title}</p>
                  </div>
                  {i === 1 ? (
                    <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#A3E635] text-[#050505]">
                      <Ico name="arrowUpRight" className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise */}
        <section className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-2">
            <div className="relative mx-auto w-full max-w-[420px]">
              <SuImage
                src={startupImages.expertise}
                alt="Product app on phone for startup expertise"
                ratio="aspect-square"
                className="rounded-full"
              />
            </div>
            <div>
              <div data-su-head>
                <Badge>Backed by real skills</Badge>
              </div>
              <h2 data-su-head className="mt-5 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold tracking-[-0.045em]">
                Deep expertise in cutting edge{" "}
                <span className="text-[#A3E635]">software solutions</span>
              </h2>
              <p data-su-head className="mt-4 text-[15px] leading-[1.7] text-white/55">
                From seed pitch sites to product marketing systems — UI, build and conversion structure from one Delhi team.
              </p>
              <ul className="mt-8 flex flex-wrap gap-6">
                {startupSkills.map((s) => (
                  <li key={s.label} className="text-center">
                    <svg width="72" height="72" viewBox="0 0 36 36" className="-rotate-90">
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
                      <circle
                        data-su-ring
                        data-value={s.value}
                        cx="18"
                        cy="18"
                        r="15.5"
                        fill="none"
                        stroke="#A3E635"
                        strokeWidth="2.5"
                        strokeDasharray="100"
                        strokeDashoffset="100"
                        pathLength={100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="mt-2 text-[12px] font-semibold text-white/70">{s.label}</p>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[#A3E635] px-5 text-[13px] font-bold text-[#050505]"
              >
                See how we work <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>
          </div>

          <ul className="mx-auto mt-14 grid max-w-[900px] gap-6 sm:grid-cols-3">
            {startupStats.map((s) => (
              <li key={s.label} className="text-center">
                <p className="text-[clamp(2rem,4vw,2.8rem)] font-semibold tracking-[-0.05em] text-[#A3E635]">
                  {s.value}
                </p>
                <p className="mt-2 text-[13px] font-medium text-white/55">{s.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Testimonials */}
        <section data-su-quotes className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <div data-su-head>
                  <Badge>What our clients say</Badge>
                </div>
                <h2 data-su-head className="mt-5 max-w-[520px] text-[clamp(1.9rem,4vw,2.8rem)] font-semibold tracking-[-0.045em]">
                  What our clients say results <span className="text-[#A3E635]">from clients</span>
                </h2>
              </div>
              <div
                data-su-stamp
                className="flex h-28 w-28 items-center justify-center rounded-full border border-[#A3E635]/50 text-center text-[9px] font-bold tracking-[0.14em] text-[#A3E635] uppercase"
                aria-hidden
              >
                Build a success brand with RWT
              </div>
            </div>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {startupTestimonials.map((t) => (
                <li
                  key={t.name}
                  data-su-quote
                  className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5"
                >
                  <p className="text-[13px] font-semibold text-[#A3E635]">★★★★★</p>
                  <p className="mt-3 text-[14px] leading-[1.65] text-white/75">{t.quote}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A3E635]/20 text-[13px] font-bold text-[#A3E635]">
                      {t.name.slice(0, 1)}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold">{t.name}</p>
                      <p className="text-[12px] text-white/45">{t.role}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Insights */}
        <section className="px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <div data-su-head className="text-center">
              <Badge>Insights that drive innovation</Badge>
              <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold tracking-[-0.045em]">
                News updates and <span className="text-[#A3E635]">expert advice</span>
              </h2>
            </div>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {startupPosts.map((p) => (
                <li key={p.title} data-su-card className="relative overflow-hidden rounded-[24px] ring-1 ring-white/10">
                  <SuImage src={p.image} alt={p.title} ratio="aspect-[16/10]" className="rounded-none" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-5 pt-16">
                    <span className="absolute top-4 left-4 rounded-lg bg-[#A3E635] px-2 py-1 text-[11px] font-bold text-[#050505]">
                      {p.date}
                    </span>
                    <p className="text-[12px] text-white/55">{p.author}</p>
                    <h3 className="mt-2 text-[1.05rem] font-semibold tracking-[-0.02em]">{p.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#A3E635] px-3.5 py-1.5 text-[12px] font-bold text-[#050505]">
                      Read more <Ico name="arrow" className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 py-16 md:px-8 md:py-20">
          <div data-su-faq-wrap className="mx-auto max-w-[720px]">
            <h2 data-su-head className="text-center text-[clamp(1.85rem,4vw,2.5rem)] font-semibold tracking-[-0.045em]">
              Startup website FAQs
            </h2>
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {startupFaqs.map((f) => (
                <li key={f.q} data-su-faq className="py-6">
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-white/55">{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 pb-8 md:px-8">
          <div
            data-su-final
            className="relative mx-auto flex max-w-[1120px] flex-col overflow-hidden rounded-[32px] px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10 md:py-14"
            style={{
              background:
                "linear-gradient(120deg,#0a1a05 0%,#12200a 40%,#050505 100%)",
            }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_80%_50%,rgba(163,230,53,0.2),transparent_60%)]" />
            <div className="relative z-[1] max-w-[520px]">
              <p className="text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[0.08em] uppercase">Let us build</p>
              <p className="mt-1 text-[clamp(2.4rem,6vw,4rem)] font-semibold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_#A3E635]">
                TOGETHER
              </p>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/60">
                Startup website development for founders who need clarity, speed and a site that sells the product — not a brochure.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact?topic=Startup%20Website%20Development"
                  className="inline-flex h-11 items-center rounded-full bg-[#A3E635] px-6 text-[14px] font-bold text-[#050505]"
                >
                  Get your startup website
                </Link>
                <Link
                  href="/services/website-design-development#website-types"
                  className="inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-[14px] font-semibold text-white"
                >
                  All website types
                </Link>
              </div>
            </div>
            <div className="relative z-[1] mt-8 w-full max-w-[320px] md:mt-0">
              <SuImage
                src={startupImages.cta}
                alt="Founder focused on building the product"
                ratio="aspect-[5/4]"
              />
            </div>
          </div>
        </section>

        {/* Directory */}
        <section className="border-t border-white/10 px-5 py-14 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-[1120px] gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
            {Object.entries(startupDirectory).map(([title, links]) => (
              <div key={title} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="text-[13px] font-bold tracking-[-0.01em]">{title}</p>
                <ul className="mt-3 space-y-2">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[13px] font-medium text-white/50 transition-colors hover:text-[#A3E635]">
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
