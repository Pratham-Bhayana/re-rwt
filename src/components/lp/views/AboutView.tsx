import Link from "next/link";
import { aboutHero, aboutNarrative, aboutPriorities, aboutStory, aboutVision, aboutWhy } from "@/data/about";
import Ico, { type IcoName } from "../Ico";
import Head from "../kit/Head";
import PageHero from "../kit/PageHero";

const PRIORITY_ICONS: IcoName[] = ["sparkle", "layers", "chart", "shield", "users", "rocket"];
const VISION_ICONS: IcoName[] = ["bolt", "erp", "layers"];

function Origin() {
  const facts = [
    { k: "Started", v: "Around six years ago, as independent work" },
    { k: "Registered", v: "September 2025" },
    { k: "Based in", v: "Delhi, serving businesses across India" },
  ];
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[520px] overflow-hidden rounded-[26px] bg-[#0a0a0c] p-7 text-white shadow-[0_50px_100px_-40px_rgba(40,20,80,0.55)]">
      <div className="lp-stripes absolute inset-0 [mask-image:radial-gradient(70%_70%_at_50%_100%,#000,transparent)]" aria-hidden="true" />
      <div className="lp-glow-arc !top-[70%]" aria-hidden="true" />
      <div className="relative flex h-full flex-col">
        <p className="lp-mono text-[#ff8a6b]">Rise With Tech</p>
        <p className="mt-3 max-w-[300px] text-[1.35rem] leading-tight font-semibold tracking-[-0.03em]">
          Closing the gap between what businesses are and how they show up digitally.
        </p>
        <dl className="mt-auto grid grid-cols-1 gap-2">
          {facts.map((f) => (
            <div key={f.k} className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.06] px-4 py-3 ring-1 ring-white/10 backdrop-blur">
              <dt className="lp-mono text-white/45">{f.k}</dt>
              <dd className="text-right text-[12.5px] text-white/85">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function AboutView() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.title}
        lead={<p>{aboutHero.lead}</p>}
        actions={
          <>
            <Link href="/contact" className="lp-btn lp-btn-dark">
              Work with us
              <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
            <Link href="/services" className="lp-btn lp-btn-light">Our services</Link>
          </>
        }
        aside={<Origin />}
      />

      <section className="pb-24 md:pb-32" aria-labelledby="about-narrative-heading">
        <div className="lp-wrap grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <Head id="about-narrative-heading" eyebrow="Who we are" title="About Rise With Tech" />
          </div>
          <ol className="space-y-3">
            {aboutNarrative.map((c) => (
              <li key={c.index} data-reveal className="lp-card p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="lp-mono rounded-full bg-[#fff1ee] px-2.5 py-1 text-[#ff5a3c]">{c.index}</span>
                  <h3 className="lp-h3">{c.label}</h3>
                </div>
                <p className="mt-4 text-[1.0625rem] leading-[1.7] tracking-[-0.01em] text-[#27272a]">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07070a] py-24 text-white md:py-32" aria-labelledby="about-vision-heading">
        <div className="lp-stripes pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_70%_at_50%_100%,#000,transparent)]" aria-hidden="true" />
        <div className="lp-glow-arc !top-[78%] opacity-80" aria-hidden="true" />
        <div className="lp-wrap relative">
          <Head dark center id="about-vision-heading" eyebrow="Where we're headed" title="Our" muted="Vision" />
          <ol className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-3">
            {aboutVision.map((c, i) => (
              <li key={c.index} data-reveal className="lp-card-dark p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,rgba(255,90,60,0.25),rgba(124,92,255,0.2))] text-[#ffb19c] ring-1 ring-white/10">
                  <svg data-draw viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <Ico.Paths name={VISION_ICONS[i % VISION_ICONS.length]} />
                  </svg>
                </span>
                <p className="lp-mono mt-6 text-white/35">{c.index}</p>
                <h3 className="lp-h3 mt-1">{c.label}</h3>
                <p className="lp-sm mt-3 text-white/60">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="about-story-heading">
        <div className="lp-wrap">
          <Head center id="about-story-heading" eyebrow="How it started" title="Our Story" lead="From one observation to a mission that still guides every project we take on." />
          <ol className="relative mx-auto mt-16 max-w-[760px]">
            <span className="absolute top-2 bottom-2 left-[11px] w-px bg-[#e4e4e7]" aria-hidden="true" />
            <span data-scrub-line className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-[linear-gradient(#ff5a3c,#7c5cff)]" aria-hidden="true" />
            {aboutStory.map((c, i) => (
              <li key={c.label} data-reveal className="relative pb-10 pl-12 last:pb-0">
                <span className="absolute top-1 left-0 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-white ring-1 ring-[#e4e4e7]">
                  <span className="h-2 w-2 rounded-full bg-[#ff5a3c]" />
                </span>
                <p className="lp-mono text-[#a1a1aa]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="lp-h3 mt-1">{c.label}</h3>
                <p className="lp-prose mt-2">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#fafaf9] py-24 md:py-28" aria-labelledby="about-why-heading">
        <div className="lp-wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Head id="about-why-heading" eyebrow="Why Rise With Tech" title="Technology shaped by" muted="real business needs" />
            <p data-reveal className="lp-sm max-w-[360px] text-[#71717a] md:text-right">
              Six reasons businesses choose us when they need more than a vendor, and a partner who understands how they actually work.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2">
            {aboutWhy.map((w, i) => (
              <li key={w.title} data-reveal className="lp-card group relative overflow-hidden p-6 pl-7">
                <span className="absolute top-0 bottom-0 left-0 w-[3px] bg-[linear-gradient(#ff5a3c,#7c5cff)] opacity-80 transition-all group-hover:w-[5px]" aria-hidden="true" />
                <span className="pointer-events-none absolute right-4 bottom-1 text-[4.5rem] leading-none font-semibold tracking-[-0.06em] text-[#f4f4f5]" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="lp-h3 relative">{w.title}</h3>
                <p className="lp-sm relative mt-2 max-w-[440px] text-[#71717a]">{w.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 md:py-28" aria-labelledby="about-priorities-heading">
        <div className="lp-wrap">
          <Head
            center
            id="about-priorities-heading"
            eyebrow="What guides us"
            title="Our Core"
            muted="Priorities"
            lead="At Rise With Tech, our priorities go beyond delivering digital services. We focus on creating technology, systems, and experiences that make businesses stronger, clearer, and better prepared for the future."
          />
          <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {aboutPriorities.map((p, i) => (
              <li key={p.title} data-reveal className="lp-card group p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1ee] text-[#ff5a3c] transition-colors group-hover:bg-[#ff5a3c] group-hover:text-white">
                    <svg data-draw viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                      <Ico.Paths name={PRIORITY_ICONS[i % PRIORITY_ICONS.length]} />
                    </svg>
                  </span>
                  <span className="lp-mono text-[#d4d4d8]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="lp-h3 mt-6">{p.title}</h3>
                <p className="lp-sm mt-2 text-[#71717a]">{p.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
