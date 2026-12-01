"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import {
  travelDirectory,
  travelFaqs,
  travelHeroChips,
  travelImages,
  travelMoments,
  travelPackages,
  travelSectionCopy,
  travelSteps,
  travelTags,
  travelTestimonials,
  travelWebsiteSeo,
} from "@/data/seo-travel-website";
import Ico from "../Ico";
import { getGsapAsync } from "../gsap";

function TrImage({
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
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 720px" className="object-cover" />
    </div>
  );
}

const activityImgs = [
  travelImages.activity1,
  travelImages.activity2,
  travelImages.activity3,
  travelImages.activity4,
];
const momentImgs = [
  travelImages.moment1,
  travelImages.moment2,
  travelImages.moment3,
  travelImages.moment4,
  travelImages.moment5,
];
const packageImgs = [
  travelImages.package1,
  travelImages.package2,
  travelImages.package3,
  travelImages.package4,
];
const reviewImgs = [
  travelImages.review1,
  travelImages.review2,
  travelImages.review3,
  travelImages.review4,
];

export default function TravelWebsiteLanding() {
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
            .from("[data-tr-crumb]", { y: 14, autoAlpha: 0, duration: 0.5 })
            .from("[data-tr-badge]", { y: 16, autoAlpha: 0, duration: 0.55 }, 0.05)
            .from("[data-tr-title]", { y: 40, autoAlpha: 0, duration: 0.95 }, 0.1)
            .from("[data-tr-glass]", { y: 28, autoAlpha: 0, duration: 0.75 }, 0.28)
            .from("[data-tr-act]", { y: 36, autoAlpha: 0, stagger: 0.07, duration: 0.65 }, 0.35);

          gsap.from("[data-tr-head]", {
            y: 30,
            autoAlpha: 0,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-tr-moments]", start: "top 80%" },
          });

          gsap.fromTo(
            "[data-tr-moment]",
            { y: 50, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-tr-moments]",
                start: "top 78%",
                end: "top 45%",
                scrub: 1,
              },
            },
          );

          gsap.fromTo(
            "[data-tr-pkg]",
            { y: 48, autoAlpha: 0, scale: 0.97 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-tr-packages]",
                start: "top 80%",
                end: "top 48%",
                scrub: 1,
              },
            },
          );

          gsap.from("[data-tr-review]", {
            y: 40,
            autoAlpha: 0,
            rotate: (i: number) => [-4, -2, 0, 2][i % 4],
            stagger: 0.08,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-tr-reviews]", start: "top 78%" },
          });

          gsap.from("[data-tr-step]", {
            x: 28,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-tr-book]", start: "top 78%" },
          });

          gsap.from("[data-tr-faq]", {
            y: 24,
            autoAlpha: 0,
            stagger: 0.09,
            duration: 0.7,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-tr-faq-wrap]", start: "top 80%" },
          });

          gsap.from("[data-tr-final]", {
            y: 36,
            autoAlpha: 0,
            scale: 0.98,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-tr-final]", start: "top 82%" },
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
        className="overflow-x-hidden bg-white text-[#0a0a0c] antialiased [font-family:var(--font-jakarta),var(--font-geist),system-ui,sans-serif]"
      >
        {/* Hero */}
        <section className="relative px-3 pt-[88px] pb-8 md:px-5 md:pt-[100px] md:pb-12">
          <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[32px]">
            <div className="relative min-h-[78vh] md:min-h-[86vh]">
              <Image
                src={travelImages.hero}
                alt="Volcanic sunrise landscape for travel websites"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" />

              <div className="relative z-[1] flex min-h-[78vh] flex-col px-5 pt-8 pb-6 md:min-h-[86vh] md:px-8 md:pt-10 md:pb-8">
                <div data-tr-crumb className="[&_a]:text-white/75 [&_span]:text-white/45">
                  <Breadcrumbs
                    items={[
                      { name: "Home", href: "/" },
                      { name: "Services", href: "/services" },
                      { name: "Websites", href: "/services/website-design-development" },
                      { name: "Travel", href: "/services/websites/travel" },
                    ]}
                  />
                </div>

                <div className="mx-auto mt-auto mb-auto max-w-[820px] text-center text-white">
                  <p
                    data-tr-badge
                    className="inline-flex rounded-full bg-white/15 px-3.5 py-1.5 text-[12px] font-semibold backdrop-blur-md ring-1 ring-white/25"
                  >
                    Travel agency &amp; tour operator websites · India
                  </p>
                  <h1
                    data-tr-title
                    className="mt-5 text-[clamp(2.2rem,5.5vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
                  >
                    {travelWebsiteSeo.h1}
                  </h1>
                  <p className="mx-auto mt-4 max-w-[560px] text-[1.02rem] leading-[1.65] text-white/85">
                    {travelWebsiteSeo.lead}
                  </p>
                </div>

                <div className="mt-auto grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] lg:items-end">
                  <div
                    data-tr-glass
                    className="rounded-[22px] bg-white/15 p-5 text-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.6)] backdrop-blur-xl ring-1 ring-white/25"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex -space-x-2">
                        {[0, 1, 2, 3].map((i) => (
                          <span key={i} className="h-7 w-7 rounded-full border-2 border-white/40 bg-white/30" />
                        ))}
                      </span>
                      <p className="text-[13px] font-semibold">Delhi team · travel brands pan-India</p>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-white/85">
                      Tour package pages, destination SEO and WhatsApp booking — so travellers enquire before they open an OTA.
                    </p>
                    <Link
                      href="/contact?topic=Travel%20Website%20Development"
                      className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[13px] font-bold text-[#0a0a0c]"
                    >
                      Get a travel website quote
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0a0a0c] text-white">
                        <Ico name="arrowUpRight" className="h-3 w-3" strokeWidth={2.2} />
                      </span>
                    </Link>
                  </div>

                  <ul className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none]">
                    {travelHeroChips.map((c, i) => (
                      <li key={c.title} data-tr-act className="w-[150px] shrink-0 sm:w-[168px]">
                        <div className="overflow-hidden rounded-[20px] bg-white/10 ring-1 ring-white/20 backdrop-blur-md">
                          <TrImage src={activityImgs[i]} alt={c.title} ratio="aspect-[3/4]" className="rounded-none" />
                          <div className="p-3 text-white">
                            <p className="text-[13px] font-bold tracking-[-0.02em]">{c.title}</p>
                            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-white/75">{c.text}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Moments */}
        <section data-tr-moments className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[980px] text-center">
            <p data-tr-head className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5 text-[12px] font-semibold text-[#52525b]">
              ✦ {travelSectionCopy.momentsBadge}
            </p>
            <h2 data-tr-head className="mt-5 text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-[-0.045em]">
              {travelSectionCopy.momentsH2Lead}{" "}
              <span className="text-[#8a857c]">{travelSectionCopy.momentsH2Rest}</span>
            </h2>
            <p data-tr-head className="mx-auto mt-4 max-w-[560px] text-[15px] leading-[1.65] text-[#5b5b66]">
              {travelSectionCopy.momentsLead}
            </p>
          </div>

          <div className="mx-auto mt-12 flex max-w-[1180px] gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
            {travelMoments.map((m, i) => (
              <article
                key={m.title}
                data-tr-moment
                className={`w-[200px] shrink-0 sm:w-[220px] ${i === 2 ? "sm:w-[240px]" : ""}`}
              >
                <TrImage src={momentImgs[i]} alt={m.title} ratio="aspect-[3/4]" />
                <div className="mt-3">
                  <p className="text-[14px] font-bold tracking-[-0.02em]">{m.title}</p>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#5b5b66]">{m.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section data-tr-packages className="bg-[#fafaf9] px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[720px] text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5 text-[12px] font-semibold text-[#52525b]">
                ✦ {travelSectionCopy.packagesBadge}
              </p>
              <h2 className="mt-5 text-[clamp(1.9rem,4.2vw,2.9rem)] font-semibold tracking-[-0.045em]">
                {travelSectionCopy.packagesH2Lead}{" "}
                <span className="text-[#a89f90]">{travelSectionCopy.packagesH2Accent}</span>
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#5b5b66]">{travelSectionCopy.packagesLead}</p>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
              <article data-tr-pkg className="relative overflow-hidden rounded-[28px]">
                <TrImage
                  src={travelImages.packageHero}
                  alt="Destination SEO pages for travel agencies in India"
                  ratio="aspect-[3/4]"
                  className="min-h-[420px] rounded-[28px] lg:aspect-auto lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 pt-20">
                  <p className="text-[1.25rem] font-semibold tracking-[-0.03em] text-white">
                    {travelSectionCopy.packageHeroCaption}
                  </p>
                </div>
              </article>

              <ul className="grid gap-4 sm:grid-cols-2">
                {travelPackages.map((p, i) => (
                  <li key={p.title} data-tr-pkg className="overflow-hidden rounded-[22px] bg-white ring-1 ring-black/[0.06]">
                    <TrImage src={packageImgs[i]} alt={p.title} ratio="aspect-[16/10]" className="rounded-none" />
                    <div className="p-4">
                      <h3 className="text-[1rem] font-bold tracking-[-0.02em]">{p.title}</h3>
                      <p className="mt-1 text-[13px] leading-[1.55] text-[#5b5b66]">{p.text}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[13px] font-semibold">{p.price}</span>
                        <Link
                          href="/contact?topic=Travel%20Website%20Development"
                          className="text-[13px] font-semibold text-[#0a0a0c] underline-offset-2 hover:underline"
                        >
                          Get quote →
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section data-tr-reviews className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[720px] text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5 text-[12px] font-semibold text-[#52525b]">
              ✦ {travelSectionCopy.reviewsBadge}
            </p>
            <h2 className="mt-5 text-[clamp(1.9rem,4.2vw,2.9rem)] font-semibold tracking-[-0.045em]">
              {travelSectionCopy.reviewsH2}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#5b5b66]">{travelSectionCopy.reviewsLead}</p>
          </div>

          <ul className="mx-auto mt-12 flex max-w-[1100px] justify-center gap-3 overflow-x-auto px-2 pb-2 [scrollbar-width:none]">
            {travelTestimonials.map((t, i) => (
              <li
                key={t.name}
                data-tr-review
                className={`w-[200px] shrink-0 overflow-hidden rounded-[22px] bg-white shadow-[0_18px_40px_-28px_rgba(10,10,20,0.35)] ring-1 ring-black/[0.06] sm:w-[220px] ${
                  i === 0 ? "-rotate-3" : i === 1 ? "-rotate-1" : i === 2 ? "rotate-0" : "rotate-2"
                }`}
              >
                <TrImage src={reviewImgs[i]} alt={t.name} ratio="aspect-[3/4]" className="rounded-none rounded-t-[22px]" />
                <div className="p-4">
                  <p className="text-[12px] text-[#f5a524]">★★★★★</p>
                  <p className="mt-2 text-[14px] font-bold">{t.name}</p>
                  <p className="text-[11px] text-[#8a857c]">{t.role}</p>
                  <p className="mt-1 text-[12px] leading-[1.5] text-[#5b5b66]">{t.quote}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* How to book */}
        <section data-tr-book className="px-5 py-16 md:px-8 md:py-24">
          <h2 className="text-center text-[clamp(1.9rem,4vw,2.8rem)] font-semibold tracking-[-0.045em]">
            {travelSectionCopy.bookH2}
          </h2>
          <ul className="mx-auto mt-6 flex max-w-[960px] flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] font-medium text-[#71717a]">
            {travelTags.map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <span className="text-[#a89f90]">✦</span> {t}
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-12 grid max-w-[1120px] items-stretch gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[28px]">
              <TrImage
                src={travelImages.book}
                alt="Travel agency website development process"
                ratio="aspect-[4/5]"
                className="min-h-[420px] rounded-[28px]"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-white/20 p-3 text-white backdrop-blur-xl ring-1 ring-white/30">
                <p className="text-[13px] leading-snug font-medium">{travelSectionCopy.bookOverlay}</p>
                <Link
                  href="/contact?topic=Travel%20Website%20Development"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-bold text-[#0a0a0c]"
                >
                  Get quote
                  <Ico name="arrowUpRight" className="h-3 w-3" strokeWidth={2.2} />
                </Link>
              </div>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[#71717a]">{travelSectionCopy.bookSub}</p>
              <h3 className="mt-2 text-[1.6rem] font-semibold tracking-[-0.03em]">{travelSectionCopy.bookH3}</h3>
              <ol className="mt-6 space-y-2">
                {travelSteps.map((s, i) => (
                  <li
                    key={s.title}
                    data-tr-step
                    className={`rounded-[18px] p-4 ${i === 0 ? "bg-[#f4f4f5]" : ""}`}
                  >
                    <p className="text-[15px] font-bold">
                      <span className="mr-2 text-[#a1a1aa]">{i + 1}</span>
                      {s.title}
                    </p>
                    <p className="mt-1 pl-6 text-[13.5px] leading-[1.55] text-[#5b5b66]">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 py-16 md:px-8 md:py-20">
          <div data-tr-faq-wrap className="mx-auto max-w-[720px]">
            <h2 className="text-center text-[clamp(1.85rem,4vw,2.5rem)] font-semibold tracking-[-0.045em]">
              {travelSectionCopy.faqH2}
            </h2>
            <ul className="mt-10 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {travelFaqs.map((f) => (
                <li key={f.q} data-tr-faq className="py-6">
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-[#5b5b66]">{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 pb-8 md:px-8">
          <div data-tr-final className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px]">
            <TrImage
              src={travelImages.cta}
              alt="Experience the magic of travel brands online"
              ratio="aspect-[21/9]"
              className="min-h-[320px] rounded-[32px]"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/35 px-6 text-center">
              <div className="max-w-[560px] text-white">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-semibold tracking-[-0.04em]">
                  {travelSectionCopy.ctaH2}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/85">{travelSectionCopy.ctaLead}</p>
                <Link
                  href="/contact?topic=Travel%20Website%20Development"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white/20 px-6 text-[14px] font-bold backdrop-blur-md ring-1 ring-white/35"
                >
                  {travelSectionCopy.ctaButton}
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0a0a0c]">
                    <Ico name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Directory */}
        <section className="border-t border-black/[0.06] bg-[#fafaf9] px-5 py-14 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-[1120px] gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-black/[0.06]">
            {Object.entries(travelDirectory).map(([title, links]) => (
              <div key={title} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="text-[13px] font-bold tracking-[-0.01em]">{title}</p>
                <ul className="mt-3 space-y-2">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[13px] font-medium text-[#5b5b66] transition-colors hover:text-[#0a0a0c]">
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
