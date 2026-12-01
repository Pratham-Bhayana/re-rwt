"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  BrainCircuit,
  Building2,
  Code2,
  LayoutDashboard,
  Layers3,
  Megaphone,
  Palette,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { services, servicesIntro, supportedIndustries, whyChooseServices } from "@/data/services";
import Ico, { type IcoName } from "../Ico";
import { href, iconFor } from "../data";
import { getGsapAsync } from "../gsap";
import Head from "../kit/Head";

const PREMIUM_SERVICE_ICON: Record<string, LucideIcon> = {
  websites: AppWindow,
  software: Code2,
  erp: Building2,
  cms: LayoutDashboard,
  ai: BrainCircuit,
  fintech: Wallet,
  mobile: Smartphone,
  branding: Palette,
  marketing: Megaphone,
  support: ShieldCheck,
};

const industryIcon = (name: string): IcoName => {
  const n = name.toLowerCase();
  if (n.includes("fin")) return "wallet";
  if (n.includes("edu") || n.includes("edtech")) return "cap";
  if (n.includes("health") || n.includes("clinic")) return "heart";
  if (n.includes("commerce") || n.includes("retail")) return "cart";
  if (n.includes("travel") || n.includes("visa")) return "plane";
  if (n.includes("estate")) return "building";
  if (n.includes("hotel") || n.includes("hospitality")) return "hotel";
  if (n.includes("recruit")) return "users";
  if (n.includes("erp")) return "erp";
  if (n.includes("startup")) return "rocket";
  if (n.includes("ngo") || n.includes("public")) return "shield";
  return "layers";
};

function ServicesGridCard() {
  return (
    <div data-h-core className="relative w-full rounded-[24px] bg-white p-4 shadow-[0_20px_50px_-30px_rgba(20,16,12,0.35)] ring-1 ring-black/[0.06] sm:p-5 md:p-6">
      <div className="mb-3.5 flex items-baseline justify-between gap-3 sm:mb-4">
        <p className="text-[1rem] font-semibold tracking-[-0.02em] text-[#0a0a0c]">Services</p>
        <p className="lp-mono text-[11px] text-[#a1a1aa]">10 disciplines</p>
      </div>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {services.map((s) => {
          const Icon = PREMIUM_SERVICE_ICON[s.id] ?? Layers3;
          return (
            <li key={s.id} data-h-tile className="min-w-0">
              <Link
                href={href(s.id)}
                className="group flex h-full min-h-[104px] flex-col items-center justify-center gap-2 rounded-[16px] bg-[#f7f7f8] px-2 py-3.5 text-center ring-1 ring-black/[0.04] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_28px_-18px_rgba(255,90,60,0.5)] hover:ring-[#ff5a3c]/30 sm:min-h-[112px]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-white text-[#ff5a3c] shadow-[0_0_0_1px_rgba(10,10,20,0.05)] transition-colors group-hover:bg-[#fff1ee] sm:h-11 sm:w-11">
                  <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={1.55} absoluteStrokeWidth aria-hidden />
                </span>
                <span className="max-w-full truncate px-0.5 text-[11.5px] font-medium leading-tight tracking-[-0.01em] text-[#3f3f46] sm:text-[12.5px]">
                  {s.shortLabel}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function ServicesIndexView() {
  const heroRef = useRef<HTMLElement>(null);
  const catalogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
          intro
            .from("[data-h-in]", { y: 18, autoAlpha: 0, duration: 0.75, stagger: 0.07 })
            .from(
              "[data-h-core]",
              { y: 28, autoAlpha: 0, scale: 0.97, duration: 0.9 },
              0.15,
            )
            .from(
              "[data-h-tile]",
              { y: 16, autoAlpha: 0, duration: 0.55, stagger: 0.045 },
              0.35,
            );
        });
      }, hero);
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  useEffect(() => {
    const el = catalogRef.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          gsap.from("[data-s-head]", {
            y: 24,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 75%" },
          });

          gsap.utils.toArray<HTMLElement>("[data-s-card]").forEach((card, i) => {
            gsap.fromTo(
              card,
              { y: 48, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: `top ${96 - (i % 4) * 2}%`,
                  end: "top 68%",
                  scrub: true,
                },
              },
            );

            const paths = card.querySelectorAll<SVGPathElement>("[data-s-ico] path");
            if (paths.length) {
              gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
              gsap.fromTo(
                paths,
                { strokeDashoffset: 1 },
                {
                  strokeDashoffset: 0,
                  ease: "none",
                  stagger: 0.08,
                  scrollTrigger: {
                    trigger: card,
                    start: "top 90%",
                    end: "top 60%",
                    scrub: true,
                  },
                },
              );
            }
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
      <section ref={heroRef} className="relative overflow-hidden bg-[#f7f7f8] pt-[104px] pb-14 md:pt-[120px] md:pb-20">
        <div className="lp-wrap relative">
          <div data-h-in>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Services", href: "/services" },
              ]}
            />
          </div>

          <div className="mt-8 grid items-center gap-10 md:mt-10 lg:mt-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-16">
            <div className="max-w-[560px] lg:py-2">
              <p data-h-in className="lp-mono text-[#ff5a3c]">Rise With Tech Services</p>
              <h1 data-h-in className="lp-h1 mt-3.5">
                IT & Digital Services Built for Modern Businesses.
              </h1>
              <p data-h-in className="lp-body mt-5 max-w-[480px] text-[#52525b]">
                From websites and custom software to AI, ERP, branding, and digital marketing — Rise With Tech delivers end-to-end digital services for companies across India.
              </p>
              <div data-h-in className="mt-8 flex flex-wrap items-center gap-2.5">
                <Link href="/contact" className="lp-btn lp-btn-dark">
                  Book a call
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
                <a href="#catalog" className="lp-btn lp-btn-light">
                  See all services
                </a>
              </div>
            </div>

            <div className="w-full lg:justify-self-end lg:max-w-[540px]">
              <ServicesGridCard />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-28" aria-labelledby="services-intro-heading">
        <div className="lp-wrap grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-16">
          <Head id="services-intro-heading" eyebrow={servicesIntro.eyebrow} title="Digital services designed for how modern businesses actually operate." />
          <div data-reveal className="lp-prose">
            {servicesIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={catalogRef}
        id="catalog"
        className="relative bg-[#07070a] py-24 text-white md:py-32"
        aria-labelledby="services-catalog-heading"
      >
        <div className="lp-dotgrid-dark pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(transparent,#000_15%,#000_85%,transparent)]" aria-hidden="true" />
        <div className="lp-wrap relative">
          <div data-s-head>
            <Head dark id="services-catalog-heading" eyebrow="Our services" title="Ten disciplines." muted="One integrated team." />
          </div>
          <ol className="mt-14 space-y-3">
            {services.map((s) => (
              <li
                key={s.id}
                id={s.id}
                data-s-card
                className="lp-card-dark grid scroll-mt-28 grid-cols-1 gap-6 p-6 md:grid-cols-[300px_minmax(0,1fr)] md:gap-10 md:p-8"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(140deg,rgba(255,90,60,0.25),rgba(255,120,80,0.12))] text-[#ffb19c] ring-1 ring-white/10">
                      <svg
                        data-s-ico
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <Ico.Paths name={iconFor(s.id)} />
                      </svg>
                    </span>
                    <span className="lp-mono text-white/35">{s.number}</span>
                  </div>
                  <h2 className="mt-5 text-[1.25rem] leading-tight font-semibold tracking-[-0.03em]">{s.title}</h2>
                  <Link href={href(s.id)} className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#ff8a6b]">
                    Explore {s.shortLabel.toLowerCase()}
                    <Ico name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                  </Link>
                </div>
                <div>
                  <p className="lp-sm text-white/60">{s.summary}</p>
                  {s.sections.map((g) => (
                    <div key={g.label ?? "items"} className="mt-5">
                      {g.label ? <p className="lp-mono text-white/35">{g.label}</p> : null}
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {g.items.map((it) => (
                          <li key={it} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[12px] text-white/70 ring-1 ring-white/10">
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-28" aria-labelledby="industries-heading">
        <div className="lp-wrap">
          <Head
            id="industries-heading"
            center
            eyebrow="Industries"
            title="Built to adapt across sectors"
            lead="Our services are designed to adapt across industries, from regulated financial platforms to fast-moving startups and enterprise operations."
          />
          <ul className="mx-auto mt-12 grid max-w-[960px] grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {supportedIndustries.map((name) => (
              <li key={name} data-reveal className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-3 text-[13px] font-medium text-[#27272a] shadow-[0_0_0_1px_rgba(10,10,20,0.07)]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#fff1ee] text-[#ff5a3c]">
                  <Ico name={industryIcon(name)} className="h-3.5 w-3.5" strokeWidth={1.9} />
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-24 md:pb-28" aria-labelledby="why-heading">
        <div className="lp-wrap">
          <Head id="why-heading" eyebrow="Why choose us" title="Why businesses choose our services" />
          <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseServices.map((w) => (
              <li key={w.number} data-reveal className="lp-card group relative overflow-hidden p-6">
                <span className="pointer-events-none absolute -right-2 -bottom-6 text-[5.5rem] leading-none font-semibold tracking-[-0.06em] text-[#f4f4f5] transition-colors duration-500 group-hover:text-[#ffe4de]" aria-hidden="true">
                  {w.number}
                </span>
                <h3 className="lp-h3 relative">{w.title}</h3>
                <p className="lp-sm relative mt-2 max-w-[320px] text-[#71717a]">{w.description}</p>
              </li>
            ))}
          </ul>

          <div data-reveal className="relative mt-16 overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#fff1ee,#f7f7f8)] p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
            <div className="max-w-[560px]">
              <h2 className="lp-h2 !text-[1.6rem]">Build the systems your business actually needs.</h2>
              <p className="lp-sm mt-3 text-[#52525b]">
                Whether you&apos;re launching a new platform, improving your digital presence, building internal tools, or exploring AI and automation, Rise With Tech is ready to help you move forward with clarity.
              </p>
            </div>
            <Link href="/plans" className="lp-btn lp-btn-dark mt-6 shrink-0 md:mt-0">
              Explore Our Plans
              <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
