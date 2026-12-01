import Link from "next/link";
import type { Crumb } from "@/components/seo/Breadcrumbs";
import { pricingCategories } from "@/data/plans";
import type { Service } from "@/data/services";
import { getServiceSeo, type ServiceSeo } from "@/data/seo-services";
import Ico from "../Ico";
import { iconFor } from "../data";
import FaqList from "../kit/FaqList";
import Head from "../kit/Head";
import PageHero from "../kit/PageHero";
import PlanCard from "../kit/PlanCard";
import Toc from "../kit/Toc";
import ServiceFacts from "./ServiceFacts";
import ServiceVisual from "./ServiceVisual";
import ServiceWebsiteTypes from "./ServiceWebsiteTypes";

const firstSentence = (t: string) => (t.match(/^[^.]+\./)?.[0] ?? t).trim();

function Sec({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-[#f0f0f2] pt-10 first:border-0 first:pt-0">
      <p data-reveal className="lp-mono text-[#a1a1aa]">{n}</p>
      <h2 data-reveal className="mt-2 text-[1.375rem] leading-[1.2] font-semibold tracking-[-0.03em]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function ServiceView({ service, seo, crumbs }: { service: Service; seo: ServiceSeo; crumbs: Crumb[] }) {
  const icon = iconFor(service.id);
  const category = pricingCategories.find((c) => c.id === seo.plansAnchor);
  const from = category?.plans[0];
  const included = service.sections.flatMap((s) => s.items);

  const toc = [
    { id: "overview", label: "Who it's for" },
    ...(service.id === "websites" ? [{ id: "website-types", label: "Website types" }] : []),
    ...seo.bodySections.map((s, i) => ({ id: `section-${i}`, label: s.heading })),
    { id: "outcomes", label: "Outcomes" },
    { id: "timeline", label: "Timeline and build" },
    { id: "included", label: "What's included" },
  ];

  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={`${service.shortLabel} · Delhi · Pan-India`}
        title={seo.h1}
        lead={<p>{seo.intro[0]}</p>}
        actions={
          <>
            <Link href="/contact" className="lp-btn lp-btn-dark">
              Book a call
              <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
            <Link href={`/plans#${seo.plansAnchor}`} className="lp-btn lp-btn-light">
              View pricing packages
            </Link>
          </>
        }
        aside={<ServiceVisual icon={icon} label={service.title} chips={included} steps={seo.process.map((p) => p.title)} />}
        asideFill
      />

      <ServiceFacts
        facts={[
          { k: "Starting from", v: from ? `${from.price}${from.period ?? ""}` : "Custom quote", icon: "wallet", tag: "Pricing" },
          { k: "Typical timeline", v: firstSentence(seo.timeline), icon: "bolt", tag: "Delivery window" },
          { k: "Delivery", v: "Delhi team, clients across India (IST)", icon: "web", tag: "Coverage" },
          { k: "Process", v: `${seo.process.length} clear steps, milestones agreed upfront`, icon: "check", tag: "Workflow" },
        ]}
      />

      <div className="lp-wrap grid grid-cols-1 gap-12 py-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20 lg:py-20">
        <aside className="hidden lg:block">
          <Toc items={toc} />
        </aside>

        <article className="max-w-[720px] space-y-14">
          <Sec id="overview" n={num()} title="Who this service is for">
            <div className="lp-prose" data-reveal>
              {seo.intro.slice(1).map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              <p>{seo.audience}</p>
            </div>
          </Sec>

          {service.id === "websites" ? <ServiceWebsiteTypes /> : null}

          {seo.bodySections.map((s, i) => (
            <Sec key={s.heading} id={`section-${i}`} n={num()} title={s.heading}>
              <div className="lp-prose" data-reveal>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </Sec>
          ))}

          <Sec id="outcomes" n={num()} title="Outcomes you can expect">
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {seo.outcomes.map((o) => (
                <li key={o} data-reveal className="flex items-start gap-3 rounded-2xl bg-[#fafaf9] p-4 text-[13.5px] leading-snug text-[#27272a] ring-1 ring-[#f0f0f2]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0a0a0c] text-white">
                    <Ico name="check" className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </Sec>

          <section id="timeline" className="grid scroll-mt-28 grid-cols-1 gap-3 border-t border-[#f0f0f2] pt-10 md:grid-cols-2">
            {[
              { t: "Typical timeline", d: seo.timeline, icon: "bolt" as const },
              { t: "How we build it", d: seo.techNotes, icon: "code" as const },
            ].map((c) => (
              <div key={c.t} data-reveal className="lp-card p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0a0a0c] text-white">
                  <Ico name={c.icon} className="h-4 w-4" />
                </span>
                <h2 className="mt-5 text-[1.0625rem] font-semibold tracking-[-0.02em]">{c.t}</h2>
                <p className="lp-sm mt-2 text-[#71717a]">{c.d}</p>
              </div>
            ))}
          </section>

          <Sec id="included" n={num()} title="What's included">
            <div className="space-y-4">
              {service.sections.map((group) => (
                <div key={group.label ?? "items"} data-reveal className="lp-card p-5 md:p-6">
                  {group.label ? <p className="lp-mono text-[#ff5a3c]">{group.label}</p> : null}
                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#3f3f46]">
                        <Ico name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff5a3c]" strokeWidth={2.4} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Sec>
        </article>
      </div>

      <section id="process" className="relative overflow-hidden bg-[#07070a] py-24 text-white md:py-28">
        <div className="lp-stripes pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_70%_at_50%_100%,#000,transparent)]" aria-hidden="true" />
        <div className="lp-wrap relative">
          <Head dark eyebrow="Delivery" title="How we deliver" muted="Five steps, no black boxes." />
          <ol className="relative mt-14 grid grid-cols-1 gap-3 md:grid-cols-5">
            <span className="absolute top-[22px] right-[10%] left-[10%] hidden h-px bg-white/10 md:block" aria-hidden="true" />
            <span data-scrub-x className="absolute top-[22px] right-[10%] left-[10%] hidden h-px origin-left bg-[linear-gradient(90deg,#ff5a3c,#7c5cff)] md:block" aria-hidden="true" />
            {seo.process.map((step, i) => (
              <li key={step.title} data-reveal className="relative">
                <span className="relative z-10 mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#15151b] text-[12px] font-semibold text-[#ff8a6b] ring-1 ring-white/15 md:mx-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lp-card-dark mt-4 p-5">
                  <h3 className="lp-h3">{step.title}</h3>
                  <p className="lp-sm mt-2 text-white/55">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {seo.relatedWork.length > 0 ? (
        <section className="py-24 md:py-28" aria-labelledby="work-heading">
          <div className="lp-wrap">
            <Head id="work-heading" eyebrow="Proof" title="Related work" />
            <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
              {seo.relatedWork.map((w, i) => (
                <article key={w.name} data-reveal className="lp-card group relative overflow-hidden p-6">
                  <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,90,60,0.18),transparent_70%)] transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
                  <p className="lp-mono text-[#a1a1aa]">Case {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-[1.0625rem] font-semibold tracking-[-0.02em]">{w.name}</h3>
                  <p className="lp-sm mt-2 text-[#71717a]">{w.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="pricing" className="relative bg-white py-24 md:py-28" aria-labelledby="pricing-heading">
        <div className="lp-dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" aria-hidden="true" />
        <div className="lp-wrap relative">
          <Head
            id="pricing-heading"
            center
            eyebrow="Pricing"
            title="Pricing packages"
            lead="Transparent starting packages for this service — inclusions, upgrade paths, and what fits your stage of growth."
          />
          {category ? (
            <div className={`mx-auto mt-12 grid max-w-[1040px] grid-cols-1 gap-4 ${category.plans.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {category.plans.slice(0, 3).map((p) => (
                <PlanCard key={p.id} plan={p} />
              ))}
            </div>
          ) : null}
          <p className="mt-10 text-center">
            <Link href={`/plans#${seo.plansAnchor}`} className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium">
              See packages
              <Ico name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
            <span className="mx-3 text-[#d4d4d8]">·</span>
            <Link href="/contact" className="text-[13.5px] text-[#71717a] hover:text-[#0a0a0c]">Get a custom quote</Link>
          </p>
        </div>
      </section>

      <section id="faq" className="pb-24 md:pb-28" aria-labelledby="faq-heading">
        <div className="lp-wrap grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
          <Head id="faq-heading" eyebrow="FAQ" title="Frequently asked questions" />
          <FaqList items={seo.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      <section className="pb-24 md:pb-28" aria-labelledby="related-heading">
        <div className="lp-wrap">
          <Head id="related-heading" eyebrow="Keep exploring" title="Related services" />
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {seo.relatedSlugs.map((slug) => {
              const r = getServiceSeo(slug);
              if (!r) return null;
              return (
                <Link key={slug} href={`/services/${slug}`} data-reveal className="lp-card group flex items-center gap-4 p-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1ee] text-[#ff5a3c]">
                    <Ico name={iconFor(r.serviceId)} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-[13.5px] font-medium">{r.h1.replace(" in India", "")}</span>
                  <Ico name="arrowUpRight" className="h-4 w-4 text-[#a1a1aa] transition-colors group-hover:text-[#ff5a3c]" strokeWidth={2} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
