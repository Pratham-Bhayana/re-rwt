import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import HealthcareWebsiteLanding from "@/components/lp/views/HealthcareWebsiteLanding";
import { healthcareFaqs, healthcareWebsiteSeo } from "@/data/seo-healthcare-website";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: healthcareWebsiteSeo.title,
  description: healthcareWebsiteSeo.description,
  path: healthcareWebsiteSeo.path,
});

export default function HealthcareWebsitePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Healthcare Website Development",
            description: healthcareWebsiteSeo.description,
            path: healthcareWebsiteSeo.path,
          }),
          faqSchema(healthcareFaqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <HealthcareWebsiteLanding />
    </>
  );
}
