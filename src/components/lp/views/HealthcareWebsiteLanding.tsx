"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import {
  healthcareDirectory,
  healthcareFaqs,
  healthcareFeatures,
  healthcareImages,
  healthcareNiches,
  healthcareProcess,
  healthcareSectionCopy,
  healthcareStats,
  healthcareTestimonials,
  healthcareWebsiteSeo,
} from "@/data/seo-healthcare-website";
import Ico from "../Ico";
import { getGsapAsync } from "../gsap";

function HcImage({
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

const nicheImage = (i: number) => {
  const map = [
    healthcareImages.hospital,
    healthcareImages.clinic,
    healthcareImages.dental,
    healthcareImages.lab,
    healthcareImages.doctor,
    healthcareImages.clinic,
    healthcareImages.wellness,
    healthcareImages.wellness,
    healthcareImages.doctor,
    healthcareImages.hospital,
    healthcareImages.booking,
    healthcareImages.booking,
  ];
  return map[i % map.length];
};

const featureImage = (i: number) => {
  const map = [
    healthcareImages.doctor,
    healthcareImages.booking,
    healthcareImages.hospital,
    healthcareImages.clinic,
  ];
  return map[i % map.length];
};

export default function HealthcareWebsiteLanding() {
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
            .from("[data-hc-crumb]", { y: 14, autoAlpha: 0, duration: 0.5 })
            .from("[data-hc-badge]", { y: 16, autoAlpha: 0, duration: 0.55 }, 0.05)
            .from("[data-hc-title]", { y: 40, autoAlpha: 0, duration: 0.95 }, 0.1)
            .from("[data-hc-lead]", { y: 22, autoAlpha: 0, duration: 0.7 }, 0.22)
            .from("[data-hc-cta]", { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0.32)
            .from("[data-hc-hero-img]", { y: 36, autoAlpha: 0, scale: 0.98, duration: 0.95 }, 0.2);

          gsap.fromTo(
            "[data-hc-niche]",
            { y: 48, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              stagger: 0.06,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-hc-niches]",
                start: "top 82%",
                end: "top 45%",
                scrub: 1,
              },
            },
          );

          gsap.utils.toArray<HTMLElement>("[data-hc-feature]").forEach((row, i) => {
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

          gsap.from("[data-hc-step]", {
            y: 28,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-hc-process]", start: "top 78%" },
          });

          gsap.from("[data-hc-quote]", {
            y: 30,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-hc-quotes]", start: "top 80%" },
          });

          gsap.from("[data-hc-faq]", {
            y: 22,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.65,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-hc-faq-wrap]", start: "top 80%" },
          });

          gsap.from("[data-hc-final]", {
            y: 36,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-hc-final]", start: "top 82%" },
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
        className="overflow-x-hidden bg-[#f4faf9] text-[#0c1a1a] antialiased [font-family:var(--font-geist),system-ui,sans-serif]"
      >
        {/* Atmosphere wash */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_20%_0%,rgba(13,148,136,0.14),transparent_55%),radial-gradient(ellipse_at_90%_10%,rgba(15,118,110,0.08),transparent_45%)]"
        />

        {/* Hero */}
        <section className="relative px-5 pt-[112px] pb-16 md:px-8 md:pt-[128px] md:pb-24">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div data-hc-crumb className="mb-6">
                <Breadcrumbs
                  items={[
                    { name: "Home", href: "/" },
                    { name: "Services", href: "/services" },
                    { name: "Websites", href: "/services/website-design-development" },
                    { name: "Healthcare", href: "/services/websites/healthcare" },
                  ]}
                />
              </div>
              <p
                data-hc-badge
                className="inline-flex rounded-full bg-[#0f766e] px-3.5 py-1.5 text-[12px] font-semibold text-white"
              >
                Clinic · Hospital · Dental · Lab · IVF · More
              </p>
              <h1
                data-hc-title
                className="mt-5 text-[clamp(2.3rem,5.5vw,3.9rem)] leading-[1.05] font-semibold tracking-[-0.05em]"
              >
                {healthcareWebsiteSeo.h1}
              </h1>
              <p data-hc-lead className="mt-5 max-w-[34rem] text-[1.05rem] leading-[1.7] text-[#3f5c5a]">
                {healthcareWebsiteSeo.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  data-hc-cta
                  href="/contact?topic=Healthcare%20Website%20Development"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0f766e] px-7 text-[14px] font-semibold text-white"
                >
                  Get your healthcare website
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
                <Link
                  data-hc-cta
                  href="/plans#websites"
                  className="inline-flex h-12 items-center rounded-full border border-[#0f766e]/20 bg-white px-6 text-[14px] font-semibold text-[#0f766e]"
                >
                  See website plans
                </Link>
              </div>
              <ul className="mt-10 flex flex-wrap gap-6">
                {healthcareStats.map((s) => (
                  <li key={s.label}>
                    <p className="text-[1.35rem] font-semibold tracking-[-0.03em] text-[#0f766e]">{s.value}</p>
                    <p className="text-[12px] font-medium text-[#5f7a78]">{s.label}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div data-hc-hero-img>
              <HcImage
                src={healthcareImages.hero}
                alt="Modern clinic waiting area for healthcare website"
                ratio="aspect-[5/4]"
                className="rounded-[28px] shadow-[0_30px_60px_-36px_rgba(15,118,110,0.45)]"
                priority
              />
            </div>
          </div>
        </section>

        {/* All niches */}
        <section data-hc-niches className="relative bg-white px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-[#0f766e] uppercase">
              {healthcareSectionCopy.nichesBadge}
            </p>
            <h2 className="mt-3 max-w-[860px] text-[clamp(1.85rem,4vw,2.85rem)] font-semibold tracking-[-0.045em]">
              {healthcareSectionCopy.nichesH2}
            </h2>
            <p className="mt-3 max-w-[560px] text-[15px] leading-[1.65] text-[#3f5c5a]">
              {healthcareSectionCopy.nichesLead}
            </p>

            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {healthcareNiches.map((n, i) => (
                <li
                  key={n.name}
                  data-hc-niche
                  className="overflow-hidden rounded-[22px] bg-[#f4faf9] ring-1 ring-[#0f766e]/10 transition-shadow hover:shadow-[0_20px_40px_-28px_rgba(15,118,110,0.35)]"
                >
                  <HcImage src={nicheImage(i)} alt={`Healthcare website for ${n.name}`} ratio="aspect-[16/10]" className="rounded-none" />
                  <div className="p-5">
                    <h3 className="text-[1.05rem] font-bold tracking-[-0.02em]">{n.name}</h3>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#3f5c5a]">{n.pitch}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {n.keywords.map((k) => (
                        <li
                          key={k}
                          className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#115e59] ring-1 ring-[#0f766e]/12"
                        >
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Features */}
        <section className="relative px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-[#0f766e] uppercase">
              {healthcareSectionCopy.featuresBadge}
            </p>
            <h2 className="mt-3 max-w-[760px] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-[-0.045em]">
              {healthcareSectionCopy.featuresH2}
            </h2>
            <p className="mt-3 max-w-[540px] text-[15px] leading-[1.65] text-[#3f5c5a]">
              {healthcareSectionCopy.featuresLead}
            </p>

            <div className="mt-14 space-y-16">
              {healthcareFeatures.map((f, i) => (
                <div
                  key={f.title}
                  data-hc-feature
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
                >
                  <HcImage src={featureImage(i)} alt={f.title} ratio="aspect-[5/4]" />
                  <div>
                    <h3 className="text-[clamp(1.35rem,3vw,1.9rem)] font-semibold tracking-[-0.035em]">{f.title}</h3>
                    <p className="mt-4 text-[15px] leading-[1.7] text-[#3f5c5a]">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section data-hc-process className="bg-[#0f3d3a] px-5 py-16 text-white md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-teal-200/50 uppercase">
              {healthcareSectionCopy.processBadge}
            </p>
            <h2 className="mt-3 max-w-[640px] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-[-0.045em]">
              {healthcareSectionCopy.processH2}
            </h2>
            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {healthcareProcess.map((p, i) => (
                <li key={p.title} data-hc-step className="rounded-[20px] bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <p className="text-[12px] font-bold text-teal-200/45">0{i + 1}</p>
                  <h3 className="mt-3 text-[1.05rem] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-white/55">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Testimonials */}
        <section data-hc-quotes className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="max-w-[640px] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-[-0.045em]">
              {healthcareSectionCopy.socialH2}
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {healthcareTestimonials.map((t) => (
                <li key={t.role} data-hc-quote className="rounded-[22px] bg-white p-6 ring-1 ring-[#0f766e]/10">
                  <p className="text-[15px] leading-[1.65] text-[#3f5c5a]">“{t.quote}”</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f766e] text-[13px] font-bold text-white">
                      {t.name.slice(0, 1)}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold">{t.name}</p>
                      <p className="text-[12px] text-[#5f7a78]">{t.role}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white px-5 py-16 md:px-8 md:py-20">
          <div data-hc-faq-wrap className="mx-auto max-w-[720px]">
            <h2 className="text-center text-[clamp(1.85rem,4vw,2.5rem)] font-semibold tracking-[-0.045em]">
              {healthcareSectionCopy.faqH2}
            </h2>
            <ul className="mt-10 divide-y divide-[#0f766e]/10 border-y border-[#0f766e]/10">
              {healthcareFaqs.map((f) => (
                <li key={f.q} data-hc-faq className="py-6">
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-[#3f5c5a]">{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 pb-8 md:px-8">
          <div data-hc-final className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px]">
            <HcImage src={healthcareImages.cta} alt="Launch your healthcare website" ratio="aspect-[21/9]" className="min-h-[300px] rounded-[32px]" />
            <div className="absolute inset-0 flex items-center bg-[#0f3d3a]/70 px-6 md:px-12">
              <div className="max-w-[560px] text-white">
                <h2 className="text-[clamp(1.7rem,3.5vw,2.6rem)] font-semibold tracking-[-0.04em]">
                  {healthcareSectionCopy.ctaH2}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/85">{healthcareSectionCopy.ctaLead}</p>
                <Link
                  href="/contact?topic=Healthcare%20Website%20Development"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-bold text-[#0f3d3a]"
                >
                  {healthcareSectionCopy.ctaButton}
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Directory */}
        <section className="border-t border-[#0f766e]/10 bg-white px-5 py-14 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-[1120px] gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0f766e]/10">
            {Object.entries(healthcareDirectory).map(([title, links]) => (
              <div key={title} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="text-[13px] font-bold tracking-[-0.01em]">{title}</p>
                <ul className="mt-3 space-y-2">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[13px] font-medium text-[#3f5c5a] transition-colors hover:text-[#0f766e]">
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
