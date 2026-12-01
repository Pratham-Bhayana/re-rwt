import Link from "next/link";
import { enterpriseEngagement, plansHero, pricingCategories, pricingNote } from "@/data/plans";
import Ico from "../Ico";
import { iconFor } from "../data";
import Head from "../kit/Head";
import PageHero from "../kit/PageHero";
import PillNav from "../kit/PillNav";
import PlanCard from "../kit/PlanCard";

export default function PlansIndexView() {
  const nav = pricingCategories.map((c) => ({ id: c.id, label: c.title.split(" & ")[0].split(",")[0] }));

  return (
    <>
      <PageHero
        center
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Plans", href: "/plans" },
        ]}
        eyebrow={plansHero.eyebrow}
        title={plansHero.headline}
        lead={
          <>
            <p className="mx-auto max-w-[620px]">{plansHero.description}</p>
            <p className="mx-auto mt-3 max-w-[560px] text-[13.5px] text-[#71717a]">{plansHero.subdescription}</p>
          </>
        }
      />

      <PillNav items={nav} />

      <div className="pt-10 pb-8">
        {pricingCategories.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-36 py-14 md:py-16" aria-labelledby={`${c.id}-heading`}>
            <div className="lp-wrap">
              <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a0a0c] text-white">
                    <svg data-draw viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                      <Ico.Paths name={iconFor(c.id)} />
                    </svg>
                  </span>
                  <div>
                    <p className="lp-mono text-[#ff5a3c]">{c.number}</p>
                    <h2 id={`${c.id}-heading`} className="mt-1 text-[1.5rem] leading-tight font-semibold tracking-[-0.035em]">{c.title}</h2>
                  </div>
                </div>
              </div>
              <div className={`mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 ${c.plans.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {c.plans.map((p) => (
                  <PlanCard key={p.id} plan={p} maxFeatures={6} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="pb-24" aria-labelledby="plans-enterprise-heading">
        <div className="lp-wrap">
          <div data-reveal className="relative overflow-hidden rounded-[26px] bg-[#07070a] p-8 text-white md:p-12">
            <div className="lp-stripes pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_80%_at_100%_100%,#000,transparent)]" aria-hidden="true" />
            <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#ff5a3c] opacity-30 blur-[80px]" aria-hidden="true" />
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
              <div>
                <p className="lp-mono text-[#ff8a6b]">{enterpriseEngagement.subtitle}</p>
                <h2 id="plans-enterprise-heading" className="lp-h2 mt-3">{enterpriseEngagement.title}</h2>
                <p className="lp-sm mt-4 max-w-[520px] text-white/60">{enterpriseEngagement.description}</p>
              </div>
              <div className="md:text-right">
                <p className="lp-mono text-white/45">{enterpriseEngagement.priceLabel}</p>
                <p className="mt-1 text-[2.5rem] leading-none font-semibold tracking-[-0.05em]">{enterpriseEngagement.price}</p>
                <p className="lp-sm mt-3 text-white/50 md:ml-auto md:max-w-[300px]">{enterpriseEngagement.priceNote}</p>
                <Link href="/contact" className="lp-btn mt-6 bg-white text-[#0a0a0c] hover:bg-[#f4f4f5]">
                  Discuss your requirements
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
            <Head eyebrow="Before you choose" title={pricingNote.title} lead={pricingNote.intro} />
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pricingNote.factors.map((f) => (
                <li key={f} data-reveal className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-[13.5px] text-[#27272a] shadow-[0_0_0_1px_rgba(10,10,20,0.07)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a3c]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="relative mt-16 overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#fff1ee,#f3efff)] p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
            <div className="max-w-[560px]">
              <h2 className="lp-h2 !text-[1.6rem]">Need a plan tailored to your business?</h2>
              <p className="lp-sm mt-3 text-[#52525b]">
                Whether you&apos;re starting with a website or building a complete digital ecosystem, Rise With Tech can help you choose the right package for your goals, budget, and scale.
              </p>
            </div>
            <Link href="/contact" className="lp-btn lp-btn-dark mt-6 shrink-0 md:mt-0">
              Discuss Your Requirements
              <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
