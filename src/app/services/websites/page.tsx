import type { Metadata } from "next";
import Link from "next/link";
import SeoPageShell from "@/components/seo/SeoPageShell";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { websiteTypes } from "@/data/website-types";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: "Website Development by Industry in India | Rise With Tech",
  description:
    "Industry website development in India — SaaS, education, healthcare, ecommerce, real estate, manufacturing, logistics and more. Delhi-based, pan-India.",
  path: "/services/websites",
});

const faqs = [
  {
    question: "Do you build industry-specific websites?",
    answer:
      "Yes. We design websites around how each industry’s buyers search and decide — clinics, schools, stores, factories, hotels and more.",
  },
  {
    question: "Are these separate from your main website service?",
    answer:
      "They are focused landing pages for each industry. The build still follows our website design and development process, with filters, trust blocks and CTAs matched to the vertical.",
  },
  {
    question: "Do you serve businesses outside Delhi?",
    answer: "Yes. We are Delhi-based and deliver pan-India.",
  },
];

export default function WebsitesHubPage() {
  return (
    <SeoPageShell>
      <JsonLd
        data={[
          serviceSchema({
            name: "Industry Website Development",
            description: metadata.description as string,
            path: "/services/websites",
          }),
          faqSchema(faqs),
        ]}
      />
      <section className="px-5 pt-[112px] pb-16 md:px-8 md:pt-[128px]">
        <div className="mx-auto max-w-[1080px]">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: "Websites", href: "/services/websites" },
            ]}
          />
          <h1 className="mt-6 max-w-[820px] text-[clamp(2rem,5vw,3.2rem)] leading-[1.08] font-semibold tracking-[-0.045em]">
            Website development by industry
          </h1>
          <p className="mt-4 max-w-[620px] text-[1.05rem] leading-[1.7] text-[#52525b]">
            Rise With Tech builds industry websites for Indian businesses. Pick the vertical closest to how your buyers search — each page covers the pages, trust cues and SEO that vertical needs.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {websiteTypes.map((w) => (
              <li key={w.slug} className="rounded-[20px] bg-white p-5 ring-1 ring-black/[0.06]">
                <h2 className="text-[1.1rem] font-semibold tracking-[-0.02em]">{w.title}</h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#52525b]">{w.pitch}</p>
                <Link
                  href={`/services/websites/${w.slug}`}
                  className="mt-4 inline-flex text-[13px] font-semibold text-[#ff5a3c]"
                >
                  {w.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SeoPageShell>
  );
}
