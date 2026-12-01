import Link from "next/link";
import type { PlanPageModel } from "@/data/seo-plans";
import { getPlanPageModel } from "@/data/seo-plans";
import { SeoCtaRow } from "@/components/seo/SeoPageShell";

type Props = {
  model: PlanPageModel;
};

export default function PlanDetailView({ model }: Props) {
  const { plan, seo, categoryTitle, serviceSlug, siblingIds } = model;
  const priceLabel = `${plan.price}${plan.period ?? ""}`;
  const bodySections = seo.bodySections ?? [];
  const outcomes = seo.outcomes ?? [];

  const toc = [
    { id: "overview", label: "Overview" },
    ...bodySections.map((s, i) => ({ id: `section-${i}`, label: s.heading })),
    { id: "included", label: "What's included" },
    { id: "compare", label: "Compare packages" },
    { id: "faq", label: "FAQs" },
  ];

  return (
    <>
      <section className="seo-detail-hero">
        <div className="seo-detail-hero-inner">
          <p className="text-[13px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase">
            {categoryTitle} · Pricing
          </p>
          <h1 className="mt-4 max-w-[920px] text-[clamp(2.1rem,4.4vw,3.2rem)] leading-[1.06] font-medium tracking-[-0.035em] text-foreground">
            {seo.h1}
          </h1>
          <div className="mt-6 inline-flex flex-wrap items-baseline gap-2 rounded-full border border-[#e8e8e8] bg-white px-5 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
            <span className="text-[12px] tracking-[0.1em] text-[#888] uppercase">
              Starting at
            </span>
            <span className="text-[1.45rem] font-medium tracking-[-0.02em] text-foreground">
              {priceLabel}
            </span>
          </div>
          {plan.badge ? (
            <p className="mt-3 text-[13px] font-medium text-[var(--accent)]">
              {plan.badge}
            </p>
          ) : null}
          <p className="mt-6 max-w-[740px] text-[17px] leading-[1.75] text-[#555]">
            {seo.intro}
          </p>
          <p className="mt-4 max-w-[740px] text-[15px] leading-[1.7] text-[#777]">
            {plan.description}
          </p>
          <SeoCtaRow
            secondaryHref={`/services/${serviceSlug}`}
            secondaryLabel="Explore the full service"
          />
        </div>
      </section>

      <div className="seo-detail-layout pt-12 md:pt-16">
        <article className="seo-detail-prose" id="overview">
          <h2>Who it&apos;s for</h2>
          <p>{seo.whoFor}</p>

          {bodySections.map((section, index) => (
            <section key={`${section.heading}-${index}`} id={`section-${index}`}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </section>
          ))}

          {outcomes.length > 0 ? (
            <>
              <h2>What you walk away with</h2>
              <ul>
                {outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          ) : null}

          <section id="included">
            <h2>What&apos;s included</h2>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="seo-detail-aside hidden lg:block">
          <div className="seo-detail-card">
            <h3>On this page</h3>
            <nav className="seo-detail-toc" aria-label="Page sections">
              {toc.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="seo-detail-card">
            <h3>{priceLabel}</h3>
            <p className="m-0 text-[14px] leading-[1.6] text-[#666]">
              Starting package price. Final scope confirmed in discovery.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-[13px] font-medium text-background transition-opacity hover:opacity-85"
            >
              Discuss this plan
            </Link>
          </div>
        </aside>
      </div>

      {siblingIds.length > 0 ? (
        <section className="seo-detail-band" id="compare">
          <div className="seo-detail-band-inner">
            <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-foreground">
              Compare related packages
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {siblingIds.map((id) => {
                const sibling = getPlanPageModel(id);
                if (!sibling) return null;
                return (
                  <Link
                    key={id}
                    href={`/plans/${id}`}
                    className="rounded-full border border-[#e0e0e0] bg-white px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground"
                  >
                    {sibling.plan.name} · {sibling.plan.price}
                    {sibling.plan.period ?? ""}
                  </Link>
                );
              })}
            </div>
            <p className="mt-6 text-[14px] text-[#777]">
              Or browse everything on the{" "}
              <Link href="/plans" className="underline underline-offset-2">
                Plans hub
              </Link>
              .
            </p>
          </div>
        </section>
      ) : null}

      <section className="bg-white px-5 py-14 md:px-8 lg:px-10" id="faq">
        <div className="mx-auto w-full max-w-[1100px]">
          <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-foreground">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-3">
            {seo.faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-[18px] border border-[#e8e8e8] bg-[#fafafa] px-5 py-4"
              >
                <summary className="cursor-pointer list-none text-[16px] font-medium text-foreground">
                  {faq.question}
                </summary>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#5a5a5a]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
