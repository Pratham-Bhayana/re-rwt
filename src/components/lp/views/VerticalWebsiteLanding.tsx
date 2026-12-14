"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import type { RemainingVertical } from "@/data/seo-remaining-websites";
import { allWebsiteVerticalLinks } from "@/data/seo-remaining-websites";
import Ico from "../Ico";
import { getGsapAsync } from "../gsap";

function VImage({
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
    <div className={`relative ${ratio} w-full overflow-hidden rounded-[20px] ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
    </div>
  );
}

export default function VerticalWebsiteLanding({ page }: { page: RemainingVertical }) {
  const root = useRef<HTMLElement>(null);
  const { theme } = page;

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
            .from("[data-v-crumb]", { y: 14, autoAlpha: 0, duration: 0.5 })
            .from("[data-v-badge]", { y: 16, autoAlpha: 0, duration: 0.55 }, 0.05)
            .from("[data-v-title]", { y: 40, autoAlpha: 0, duration: 0.95 }, 0.1)
            .from("[data-v-lead]", { y: 22, autoAlpha: 0, duration: 0.7 }, 0.22)
            .from("[data-v-cta]", { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0.32)
            .from("[data-v-hero-img]", { y: 36, autoAlpha: 0, scale: 0.98, duration: 0.95 }, 0.2);

          gsap.fromTo(
            "[data-v-niche]",
            { y: 48, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              stagger: 0.06,
              ease: "none",
              scrollTrigger: { trigger: "[data-v-niches]", start: "top 82%", end: "top 45%", scrub: 1 },
            },
          );

          gsap.utils.toArray<HTMLElement>("[data-v-feature]").forEach((row, i) => {
            gsap.from(row.children, {
              x: i % 2 === 0 ? -32 : 32,
              y: 24,
              autoAlpha: 0,
              stagger: 0.12,
              duration: 0.9,
              ease: "expo.out",
              scrollTrigger: { trigger: row, start: "top 78%" },
            });
          });

          gsap.from("[data-v-step]", {
            y: 28,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-v-process]", start: "top 78%" },
          });

          gsap.from("[data-v-quote]", {
            y: 30,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-v-quotes]", start: "top 80%" },
          });

          gsap.from("[data-v-faq]", {
            y: 22,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.65,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-v-faq-wrap]", start: "top 80%" },
          });

          gsap.from("[data-v-final]", {
            y: 36,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-v-final]", start: "top 82%" },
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

  const topic = encodeURIComponent(`${page.name} Website Development`);

  return (
    <>
      <Header />
      <main
        ref={root}
        className="overflow-x-hidden antialiased [font-family:var(--font-geist),system-ui,sans-serif]"
        style={{ background: theme.bg, color: theme.ink }}
      >
        <section className="relative px-5 pt-[112px] pb-16 md:px-8 md:pt-[128px] md:pb-24">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div data-v-crumb className="mb-6">
                <Breadcrumbs
                  items={[
                    { name: "Home", href: "/" },
                    { name: "Services", href: "/services" },
                    { name: "Websites", href: "/services/websites" },
                    { name: page.crumb, href: page.seo.path },
                  ]}
                />
              </div>
              <p
                data-v-badge
                className="inline-flex rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-white"
                style={{ background: theme.accent }}
              >
                {page.badge}
              </p>
              <h1 data-v-title className="mt-5 text-[clamp(2.2rem,5.2vw,3.7rem)] leading-[1.06] font-semibold tracking-[-0.05em]">
                {page.seo.h1}
              </h1>
              <p data-v-lead className="mt-5 max-w-[36rem] text-[1.05rem] leading-[1.7]" style={{ color: theme.muted }}>
                {page.seo.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  data-v-cta
                  href={`/contact?topic=${topic}`}
                  className="inline-flex h-12 items-center gap-2 rounded-full px-7 text-[14px] font-semibold text-white"
                  style={{ background: theme.accent }}
                >
                  Get your {page.name.toLowerCase()} website
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
                <Link
                  data-v-cta
                  href="/plans#websites"
                  className="inline-flex h-12 items-center rounded-full border bg-white px-6 text-[14px] font-semibold"
                  style={{ borderColor: theme.ring, color: theme.accent }}
                >
                  See website plans
                </Link>
              </div>
              <ul className="mt-10 flex flex-wrap gap-6">
                {page.stats.map((s) => (
                  <li key={s.label}>
                    <p className="text-[1.35rem] font-semibold tracking-[-0.03em]" style={{ color: theme.accent }}>
                      {s.value}
                    </p>
                    <p className="text-[12px] font-medium" style={{ color: theme.muted }}>
                      {s.label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div data-v-hero-img>
              <VImage
                src={page.images.hero}
                alt={page.images.alt}
                ratio="aspect-[5/4]"
                className="rounded-[28px] shadow-[0_30px_60px_-36px_rgba(10,10,20,0.4)]"
                priority
              />
            </div>
          </div>
        </section>

        <section data-v-niches className="bg-white px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase" style={{ color: theme.accent }}>
              {page.copy.nichesBadge}
            </p>
            <h2 className="mt-3 max-w-[860px] text-[clamp(1.85rem,4vw,2.85rem)] font-semibold tracking-[-0.045em]">
              {page.copy.nichesH2}
            </h2>
            <p className="mt-3 max-w-[580px] text-[15px] leading-[1.65]" style={{ color: theme.muted }}>
              {page.copy.nichesLead}
            </p>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.niches.map((n) => (
                <li
                  key={n.name}
                  data-v-niche
                  className="overflow-hidden rounded-[22px] p-5 ring-1"
                  style={{ background: theme.bg, boxShadow: `0 0 0 1px ${theme.ring}` }}
                >
                  <h3 className="text-[1.05rem] font-bold tracking-[-0.02em]">{n.name}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55]" style={{ color: theme.muted }}>
                    {n.pitch}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {n.keywords.map((k) => (
                      <li
                        key={k}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold"
                        style={{ color: theme.accent, boxShadow: `0 0 0 1px ${theme.ring}` }}
                      >
                        {k}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase" style={{ color: theme.accent }}>
              {page.copy.featuresBadge}
            </p>
            <h2 className="mt-3 max-w-[760px] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-[-0.045em]">
              {page.copy.featuresH2}
            </h2>
            <p className="mt-3 max-w-[560px] text-[15px] leading-[1.65]" style={{ color: theme.muted }}>
              {page.copy.featuresLead}
            </p>
            <div className="mt-14 space-y-16">
              {page.features.map((f, i) => (
                <div
                  key={f.title}
                  data-v-feature
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
                >
                  <VImage src={page.images.hero} alt={f.title} ratio="aspect-[5/4]" />
                  <div>
                    <h3 className="text-[clamp(1.35rem,3vw,1.9rem)] font-semibold tracking-[-0.035em]">{f.title}</h3>
                    <p className="mt-4 text-[15px] leading-[1.7]" style={{ color: theme.muted }}>
                      {f.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-v-process className="px-5 py-16 text-white md:px-8 md:py-24" style={{ background: theme.dark }}>
          <div className="mx-auto max-w-[1120px]">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-white/45 uppercase">{page.copy.processBadge}</p>
            <h2 className="mt-3 max-w-[640px] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-[-0.045em]">
              {page.copy.processH2}
            </h2>
            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {page.process.map((p, i) => (
                <li key={p.title} data-v-step className="rounded-[20px] bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <p className="text-[12px] font-bold text-white/40">0{i + 1}</p>
                  <h3 className="mt-3 text-[1.05rem] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-white/55">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section data-v-quotes className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="max-w-[640px] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-[-0.045em]">
              {page.copy.socialH2}
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {page.testimonials.map((t) => (
                <li key={t.role} data-v-quote className="rounded-[22px] bg-white p-6" style={{ boxShadow: `0 0 0 1px ${theme.ring}` }}>
                  <p className="text-[15px] leading-[1.65]" style={{ color: theme.muted }}>
                    “{t.quote}”
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-bold text-white"
                      style={{ background: theme.accent }}
                    >
                      {t.name.slice(0, 1)}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold">{t.name}</p>
                      <p className="text-[12px]" style={{ color: theme.muted }}>
                        {t.role}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white px-5 py-16 md:px-8 md:py-20">
          <div data-v-faq-wrap className="mx-auto max-w-[720px]">
            <h2 className="text-center text-[clamp(1.85rem,4vw,2.5rem)] font-semibold tracking-[-0.045em]">{page.copy.faqH2}</h2>
            <ul className="mt-10 divide-y border-y" style={{ borderColor: theme.ring }}>
              {page.faqs.map((f) => (
                <li key={f.q} data-v-faq className="py-6" style={{ borderColor: theme.ring }}>
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7]" style={{ color: theme.muted }}>
                    {f.a}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-5 pb-8 md:px-8">
          <div data-v-final className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px]">
            <VImage src={page.images.hero} alt={page.copy.ctaH2} ratio="aspect-[21/9]" className="min-h-[300px] rounded-[32px]" />
            <div className="absolute inset-0 flex items-center px-6 md:px-12" style={{ background: `${theme.dark}c7` }}>
              <div className="max-w-[560px] text-white">
                <h2 className="text-[clamp(1.7rem,3.5vw,2.6rem)] font-semibold tracking-[-0.04em]">{page.copy.ctaH2}</h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/85">{page.copy.ctaLead}</p>
                <Link
                  href={`/contact?topic=${topic}`}
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-bold"
                  style={{ color: theme.dark }}
                >
                  {page.copy.ctaButton}
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t bg-white px-5 py-14 md:px-8 md:py-16" style={{ borderColor: theme.ring }}>
          <div className="mx-auto grid max-w-[1120px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-[13px] font-bold">This vertical</p>
              <ul className="mt-3 space-y-2">
                {page.related.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[13px] font-medium hover:underline" style={{ color: theme.muted }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-2">
              <p className="text-[13px] font-bold">Websites by industry</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {allWebsiteVerticalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[13px] font-medium hover:underline" style={{ color: theme.muted }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[13px] font-bold">Company</p>
              <ul className="mt-3 space-y-2">
                {[
                  { label: "About Rise With Tech", href: "/about" },
                  { label: "Web development company in Delhi", href: "/web-development-company-in-delhi" },
                  { label: "Book a call", href: "/contact" },
                  { label: "Plans & pricing", href: "/plans" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[13px] font-medium hover:underline" style={{ color: theme.muted }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
