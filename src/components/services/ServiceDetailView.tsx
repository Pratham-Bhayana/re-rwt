import Link from "next/link";
import type { Service } from "@/data/services";
import type { ServiceSeo } from "@/data/seo-services";
import { getServiceSeo } from "@/data/seo-services";
import { SeoCtaRow } from "@/components/seo/SeoPageShell";

type Props = {
  service: Service;
  seo: ServiceSeo;
};

export default function ServiceDetailView({ service, seo }: Props) {
  const toc = [
    { id: "overview", label: "Overview" },
    ...seo.bodySections.map((s, i) => ({
      id: `section-${i}`,
      label: s.heading,
    })),
    { id: "included", label: "What's included" },
    { id: "process", label: "How we deliver" },
    { id: "pricing", label: "Pricing" },
    { id: "faq", label: "FAQs" },
  ];

  return (
    <>
      <section className="seo-detail-hero">
        <div className="seo-detail-hero-inner">
          <p className="text-[13px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase">
            {service.shortLabel} · Delhi · Pan-India
          </p>
          <h1 className="mt-4 max-w-[920px] text-[clamp(2.15rem,4.6vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.035em] text-foreground">
            {seo.h1}
          </h1>
          <div className="mt-6 max-w-[740px] space-y-4 text-[17px] leading-[1.75] text-[#555]">
            {seo.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <SeoCtaRow
            secondaryHref={`/plans#${seo.plansAnchor}`}
            secondaryLabel="View pricing packages"
          />
        </div>
      </section>

      <div className="seo-detail-layout pt-12 md:pt-16">
        <article className="seo-detail-prose" id="overview">
          <h2>Who this service is for</h2>
          <p>{seo.audience}</p>

          {seo.bodySections.map((section, index) => (
            <section key={section.heading} id={`section-${index}`}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </section>
          ))}

          <h2>Outcomes you can expect</h2>
          <ul>
            {seo.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Typical timeline</h2>
          <p>{seo.timeline}</p>

          <h2>How we build it</h2>
          <p>{seo.techNotes}</p>

          <section id="included">
            <h2>What&apos;s included</h2>
            {service.sections.map((section) => (
              <div key={section.label ?? "items"}>
                {section.label ? (
                  <p className="mb-3 mt-6 text-[13px] font-semibold tracking-[0.12em] text-[#888] uppercase">
                    {section.label}
                  </p>
                ) : null}
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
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
            <h3>Ready to talk?</h3>
            <p className="m-0 text-[14px] leading-[1.6] text-[#666]">
              Delhi-based team. Clear scope, IST communication, delivery across
              India.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-[13px] font-medium text-background transition-opacity hover:opacity-85"
            >
              Book a call
            </Link>
          </div>
        </aside>
      </div>

      <section className="seo-detail-band" id="process">
        <div className="seo-detail-band-inner">
          <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-foreground">
            How we deliver
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {seo.process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[20px] border border-[#e8e8e8] bg-white p-5"
              >
                <p className="text-[12px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[1.05rem] font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#666]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {seo.relatedWork.length > 0 ? (
        <section className="bg-white px-5 py-14 md:px-8 lg:px-10">
          <div className="mx-auto w-full max-w-[1100px]">
            <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-foreground">
              Related work
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {seo.relatedWork.map((work) => (
                <article
                  key={work.name}
                  className="rounded-[20px] border border-[#e8e8e8] bg-[#fafafa] p-6"
                >
                  <h3 className="text-[1.1rem] font-medium text-foreground">
                    {work.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#5a5a5a]">
                    {work.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="seo-detail-band" id="pricing">
        <div className="seo-detail-band-inner">
          <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-foreground">
            Pricing packages
          </h2>
          <p className="mt-3 max-w-[640px] text-[16px] leading-[1.7] text-[#5a5a5a]">
            Transparent starting packages for this service — inclusions, upgrade
            paths, and what fits your stage of growth.
          </p>
          <SeoCtaRow
            primaryHref={`/plans#${seo.plansAnchor}`}
            primaryLabel="See packages"
            secondaryHref="/contact"
            secondaryLabel="Get a custom quote"
          />
        </div>
      </section>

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

      <section className="border-t border-[#ececec] bg-[#f7f7f7] px-5 py-14 md:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1100px]">
          <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-foreground">
            Related services
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {seo.relatedSlugs.map((slug) => {
              const related = getServiceSeo(slug);
              if (!related) return null;
              return (
                <Link
                  key={slug}
                  href={`/services/${slug}`}
                  className="rounded-full border border-[#e0e0e0] bg-white px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground"
                >
                  {related.h1.replace(" in India", "")}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
