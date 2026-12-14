import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import SeoPageShell from "@/components/seo/SeoPageShell";
import LocalSeoLanding from "@/components/lp/views/LocalSeoLanding";
import { delhiSoftwareSeo } from "@/data/seo-local-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: delhiSoftwareSeo.title,
  description: delhiSoftwareSeo.description,
  path: delhiSoftwareSeo.path,
});

const faqs = [
  {
    q: "What does a software development company in Delhi build?",
    a: "Custom web apps, internal tools, admin panels, ERP-style systems, portals and integrations around how your team actually works.",
  },
  {
    q: "How much does custom software cost in Delhi?",
    a: "Focused custom software packages typically start from ₹3.5 lakh. Multi-module and enterprise systems are scoped from workflows. We share a fixed quote before engineering starts.",
  },
  {
    q: "Can you work with teams outside Delhi?",
    a: "Yes. We are Delhi-based and deliver pan-India, with NCR meetings when they help.",
  },
  {
    q: "Do you also build the marketing website?",
    a: "Yes. Many Delhi companies need both a public website and an internal system. Those can be sequenced in one roadmap.",
  },
];

export default function DelhiSoftwarePage() {
  return (
    <SeoPageShell>
      <JsonLd
        data={[
          serviceSchema({
            name: delhiSoftwareSeo.h1,
            description: delhiSoftwareSeo.description,
            path: delhiSoftwareSeo.path,
          }),
          faqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <LocalSeoLanding
        crumb="Software development company in Delhi"
        h1={delhiSoftwareSeo.h1}
        path={delhiSoftwareSeo.path}
        imageAlt="Delhi city view for software development company"
        lead="Rise With Tech is a software development company in Delhi. We build custom software, ERP-style systems, admin panels and internal tools for businesses in Delhi NCR and across India."
        blocks={[
          {
            heading: "Custom software instead of spreadsheet operations",
            paragraphs: [
              "Delhi NCR companies often run approvals, inventory, leads and reporting across sheets, WhatsApp and email. A software development company in Delhi should map that workflow, then build roles, dashboards and integrations your team will actually use.",
              "We scope modules, prototype flows, then engineer in short cycles with demos. Security, access control and handover are part of delivery.",
            ],
          },
          {
            heading: "ERP, CMS and business systems",
            paragraphs: [
              "If the job is operations, we build ERP-style modules for inventory, approvals and reports. If the job is content or leads, we build CMS and admin panels. If the job is a customer-facing product, we build the web app and the admin behind it.",
            ],
          },
          {
            heading: "How Delhi teams work with us",
            paragraphs: [
              "Discovery and reviews can happen in NCR. Engineering runs with shared milestones. After launch we support training, fixes and iteration. Website and SEO work can sit on the same roadmap when the public site also needs to generate demand.",
            ],
          },
        ]}
        faqs={faqs}
        related={[
          { label: "Custom software development", href: "/services/custom-software-development" },
          { label: "ERP systems", href: "/services/erp-business-management-systems" },
          { label: "CMS & admin panels", href: "/services/cms-admin-panels" },
          { label: "Web development company in Delhi", href: "/web-development-company-in-delhi" },
        ]}
      />
    </SeoPageShell>
  );
}
