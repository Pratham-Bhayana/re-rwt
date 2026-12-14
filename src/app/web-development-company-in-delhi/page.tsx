import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import SeoPageShell from "@/components/seo/SeoPageShell";
import LocalSeoLanding from "@/components/lp/views/LocalSeoLanding";
import { delhiWebDevSeo } from "@/data/seo-local-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: delhiWebDevSeo.title,
  description: delhiWebDevSeo.description,
  path: delhiWebDevSeo.path,
});

const faqs = [
  {
    q: "Why hire a web development company in Delhi instead of a freelancer?",
    a: "A Delhi team can meet in NCR, ship design, build, SEO structure and handover as one process, and stay available after launch. That matters when the website is a sales channel, not a side project.",
  },
  {
    q: "How much does website development cost in Delhi?",
    a: "Starter business websites start from ₹25,000. Growth sites with CMS typically start from ₹75,000. Scope depends on pages, catalogue and integrations. We share a fixed quote before work begins.",
  },
  {
    q: "Do you only work with Delhi clients?",
    a: "No. We are based in Delhi and work pan-India. In-person reviews are available across Delhi NCR.",
  },
  {
    q: "Is SEO included in the website build?",
    a: "Yes. Titles, URL structure, mobile performance, schema and sitemap setup are part of website development. Ongoing SEO retainers are a separate growth service.",
  },
];

export default function DelhiWebDevPage() {
  return (
    <SeoPageShell>
      <JsonLd
        data={[
          serviceSchema({
            name: delhiWebDevSeo.h1,
            description: delhiWebDevSeo.description,
            path: delhiWebDevSeo.path,
          }),
          faqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <LocalSeoLanding
        crumb="Web development company in Delhi"
        h1={delhiWebDevSeo.h1}
        path={delhiWebDevSeo.path}
        imageAlt="Delhi city view for web development company"
        lead="Rise With Tech is a Delhi-based web development company. We design and build business websites, ecommerce stores and redesigns for companies in Delhi NCR and across India — mobile-first, SEO-ready and wired for enquiries."
        blocks={[
          {
            heading: "What Delhi businesses need from a website",
            paragraphs: [
              "Most buyers in Delhi NCR open your site on a phone, compare you with two competitors, and decide whether you look real. A web development company in Delhi should plan for that: fast load on mid-range Android, clear offers, WhatsApp or call CTAs, and pages that match searches like your service plus city.",
              "We build corporate sites, service-business sites, ecommerce, clinic and education sites, and campaign landing pages. The stack is modern and SEO-controllable, with a CMS when your team needs to edit without a developer.",
            ],
          },
          {
            heading: "Website design and development, not a template dump",
            paragraphs: [
              "Discovery covers audience, competitors, pages and conversion paths. Design is mobile-first. Build includes forms, analytics, basic on-page SEO and launch checks. You get a fixed quote and milestones before work starts.",
              "Industry pages we already ship include healthcare, education, travel, SaaS, ecommerce, real estate, manufacturing and logistics — so the IA matches how those buyers decide.",
            ],
          },
          {
            heading: "Delhi NCR delivery with pan-India reach",
            paragraphs: [
              "Meetings can happen in Delhi NCR. Build, reviews and launch run remotely for teams in Gurugram, Noida, Faridabad and the rest of India. After launch, maintenance and SEO support keep the site useful instead of frozen.",
            ],
          },
        ]}
        faqs={faqs}
        related={[
          { label: "Website design & development", href: "/services/website-design-development" },
          { label: "Industry websites", href: "/services/websites" },
          { label: "SEO company in Delhi", href: "/seo-company-in-delhi" },
          { label: "Software development company in Delhi", href: "/software-development-company-in-delhi" },
        ]}
      />
    </SeoPageShell>
  );
}
