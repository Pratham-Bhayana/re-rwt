import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import SeoPageShell from "@/components/seo/SeoPageShell";
import LocalSeoLanding from "@/components/lp/views/LocalSeoLanding";
import { delhiSeoSeo } from "@/data/seo-local-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: delhiSeoSeo.title,
  description: delhiSeoSeo.description,
  path: delhiSeoSeo.path,
});

const faqs = [
  {
    q: "What does an SEO company in Delhi actually do?",
    a: "Technical fixes, page structure, local SEO, content aimed at buyer searches, and tracking of rankings alongside enquiries. The work is judged by visibility and leads, not vanity metrics.",
  },
  {
    q: "How much does SEO cost in Delhi?",
    a: "Growth SEO retainers typically start from ₹75,000 per month depending on competition, site size and content volume. Website SEO setup is included in new builds. We share scope before work begins.",
  },
  {
    q: "Do you do local SEO for Delhi NCR?",
    a: "Yes. Local SEO includes on-site location signals, service pages, schema and guidance for Google Business Profile consistency.",
  },
  {
    q: "How long does SEO take?",
    a: "Technical and on-page fixes can move quickly. Competitive Delhi queries usually need months of content, authority and conversion work. We report on activity and outcomes, not overnight ranking promises.",
  },
];

export default function DelhiSeoPage() {
  return (
    <SeoPageShell>
      <JsonLd
        data={[
          serviceSchema({
            name: delhiSeoSeo.h1,
            description: delhiSeoSeo.description,
            path: delhiSeoSeo.path,
          }),
          faqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <LocalSeoLanding
        crumb="SEO company in Delhi"
        h1={delhiSeoSeo.h1}
        path={delhiSeoSeo.path}
        imageAlt="Delhi city view for SEO company"
        lead="Rise With Tech is a Delhi-based SEO and digital marketing team. We help businesses in Delhi NCR and across India get found for the searches that produce enquiries — technical SEO, local search, content and conversion on the same site."
        blocks={[
          {
            heading: "SEO that starts with a site Google can crawl",
            paragraphs: [
              "An SEO company in Delhi should fix crawl, titles, speed and internal links before promising rankings. We audit indexation, sitemap coverage, Core Web Vitals and page intent, then plan keywords around services and cities you actually serve.",
              "Because we also build websites, we can change the pages themselves — not only write recommendations your developer never ships.",
            ],
          },
          {
            heading: "Local SEO for Delhi, Gurugram, Noida and pan-India brands",
            paragraphs: [
              "Local intent is service plus city: clinic in South Delhi, manufacturer in Noida, agency in Gurugram. We structure pages and NAP signals for that reality, and support Google Business Profile consistency. Thin duplicate city pages are not the plan.",
            ],
          },
          {
            heading: "Content, conversion and monthly growth",
            paragraphs: [
              "Rankings without enquiries waste traffic. We align landing pages, CTAs and tracking with the keywords we target. Retainers cover technical work, content and reporting. See digital marketing and SEO plans for package scope.",
            ],
          },
        ]}
        faqs={faqs}
        related={[
          { label: "Digital marketing & SEO", href: "/services/digital-marketing" },
          { label: "SEO & growth package", href: "/plans/growth-accelerator" },
          { label: "Web development company in Delhi", href: "/web-development-company-in-delhi" },
          { label: "Landing page development", href: "/services/websites/landing-page" },
        ]}
      />
    </SeoPageShell>
  );
}
