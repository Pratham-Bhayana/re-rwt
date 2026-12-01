import Link from "next/link";
import type { Crumb } from "@/components/seo/Breadcrumbs";
import type { PlanPageModel } from "@/data/seo-plans";
import { getPlanPageModel } from "@/data/seo-plans";
import Ico from "../Ico";
import { iconFor } from "../data";
import FaqList from "../kit/FaqList";
import Head from "../kit/Head";
import PageHero from "../kit/PageHero";
import PlanCard from "../kit/PlanCard";
import Toc from "../kit/Toc";

function PriceCard({ model }: { model: PlanPageModel }) {
  const { plan, categoryTitle, categoryId } = model;
  return (
    <div className="beam relative mx-auto w-full max-w-[440px] overflow-hidden rounded-[24px] bg-[#0a0a0c] p-7 text-white shadow-[0_50px_100px_-40px_rgba(255,90,60,0.5)]">
      <div className="lp-stripes pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(transparent,#000)]" aria-hidden="true" />
      <div className="absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[#7c5cff] opacity-30 blur-[60px]" aria-hidden="true" />
      <div className="relative flex items-center justify-between">
        <span className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#ff5a3c,#7c5cff)]">
            <Ico name={iconFor(categoryId)} className="h-4 w-4" />
          </span>
          <span className="text-[13px] text-white/70">{categoryTitle}</span>
        </span>
        {plan.badge ? <span className="lp-mono rounded-full bg-[#ff5a3c] px-2 py-1 !text-[10px]">{plan.badge}</span> : null}
      </div>
      <p className="lp-mono relative mt-8 text-white/45">Starting at</p>
      <p className="relative mt-1 flex items-baseline gap-2">
        <span className="text-[2.75rem] leading-none font-semibold tracking-[-0.05em]">{plan.price}</span>
        {plan.period ? <span className="text-[13px] text-white/50">{plan.period}</span> : null}
      </p>
      <p className="lp-sm relative mt-4 text-white/60">{plan.description}</p>
      <ul className="relative mt-6 space-y-2.5">
        {plan.features.slice(0, 4).map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[13px] text-white/80">
            <Ico name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff8a6b]" strokeWidth={2.4} />
            {f}
          </li>
        ))}
      </ul>
      <Link href="/contact" className="lp-btn relative mt-7 w-full bg-white text-[#0a0a0c] hover:bg-[#f4f4f5]">
        Discuss this plan
      </Link>
      <p className="relative mt-3 text-center text-[11.5px] text-white/40">Final scope confirmed in discovery.</p>
    </div>
  );
}

export default function PlanView({ model, crumbs }: { model: PlanPageModel; crumbs: Crumb[] }) {
  const { plan, seo, categoryTitle, serviceSlug, siblingIds } = model;
  const bodySections = seo.bodySections ?? [];
  const outcomes = seo.outcomes ?? [];
  const siblings = siblingIds.map((id) => getPlanPageModel(id)?.plan).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const toc = [
    { id: "overview", label: "Who it's for" },
    ...bodySections.map((s, i) => ({ id: `section-${i}`, label: s.heading })),
    ...(outcomes.length ? [{ id: "outcomes", label: "What you walk away with" }] : []),
    { id: "included", label: "What's included" },
  ];

  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={`${categoryTitle} · Pricing`}
        title={seo.h1}
        lead={<p>{seo.intro}</p>}
        actions={
          <>
            <Link href="/contact" className="lp-btn lp-btn-dark">
              Talk to us
              <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
            <Link href={`/services/${serviceSlug}`} className="lp-btn lp-btn-light">
              Explore the full service
            </Link>
          </>
        }
        aside={<PriceCard model={model} />}
      />

      <div className="lp-wrap grid grid-cols-1 gap-12 pt-6 pb-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
        <aside className="hidden lg:block">
          <Toc items={toc} />
        </aside>
        <article className="max-w-[720px] space-y-14">
          <section id="overview" className="scroll-mt-28">
            <p data-reveal className="lp-mono text-[#a1a1aa]">{num()}</p>
            <h2 data-reveal className="mt-2 text-[1.375rem] font-semibold tracking-[-0.03em]">Who it&apos;s for</h2>
            <div data-reveal className="lp-prose mt-5">
              <p>{seo.whoFor}</p>
            </div>
          </section>

          {bodySections.map((s, i) => (
            <section key={`${s.heading}-${i}`} id={`section-${i}`} className="scroll-mt-28 border-t border-[#f0f0f2] pt-10">
              <p data-reveal className="lp-mono text-[#a1a1aa]">{num()}</p>
              <h2 data-reveal className="mt-2 text-[1.375rem] font-semibold tracking-[-0.03em]">{s.heading}</h2>
              <div data-reveal className="lp-prose mt-5">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          {outcomes.length > 0 ? (
            <section id="outcomes" className="scroll-mt-28 border-t border-[#f0f0f2] pt-10">
              <p data-reveal className="lp-mono text-[#a1a1aa]">{num()}</p>
              <h2 data-reveal className="mt-2 text-[1.375rem] font-semibold tracking-[-0.03em]">What you walk away with</h2>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {outcomes.map((o) => (
                  <li key={o} data-reveal className="flex items-start gap-3 rounded-2xl bg-[#fafaf9] p-4 text-[13.5px] leading-snug text-[#27272a] ring-1 ring-[#f0f0f2]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0a0a0c] text-white">
                      <Ico name="check" className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section id="included" className="scroll-mt-28 border-t border-[#f0f0f2] pt-10">
            <p data-reveal className="lp-mono text-[#a1a1aa]">{num()}</p>
            <h2 data-reveal className="mt-2 text-[1.375rem] font-semibold tracking-[-0.03em]">What&apos;s included</h2>
            <div data-reveal className="lp-card mt-5 p-5 md:p-6">
              <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-[#3f3f46]">
                    <Ico name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff5a3c]" strokeWidth={2.4} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>

      {siblings.length > 0 ? (
        <section id="compare" className="relative bg-white py-24 md:py-28" aria-labelledby="compare-heading">
          <div className="lp-dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" aria-hidden="true" />
          <div className="lp-wrap relative">
            <Head id="compare-heading" center eyebrow="Compare" title="Compare related packages" lead={<>Or browse everything on the <Link href="/plans" className="underline underline-offset-4">Plans hub</Link>.</>} />
            <div className={`mx-auto mt-12 grid max-w-[1040px] grid-cols-1 gap-4 ${siblings.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {siblings.slice(0, 3).map((p) => (
                <PlanCard key={p.id} plan={p} maxFeatures={5} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="faq" className="pb-24 md:pb-28" aria-labelledby="faq-heading">
        <div className="lp-wrap grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
          <Head id="faq-heading" eyebrow="FAQ" title="Frequently asked questions" />
          <FaqList items={seo.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>
    </>
  );
}
