import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import SaasWebsiteLanding from "@/components/lp/views/SaasWebsiteLanding";
import { saasFaqs, saasWebsiteSeo } from "@/data/seo-saas-website";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: saasWebsiteSeo.title,
  description: saasWebsiteSeo.description,
  path: saasWebsiteSeo.path,
});

export default function SaasWebsitePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "SaaS Website Development",
            description: saasWebsiteSeo.description,
            path: saasWebsiteSeo.path,
          }),
          faqSchema(saasFaqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <SaasWebsiteLanding />
    </>
  );
}
