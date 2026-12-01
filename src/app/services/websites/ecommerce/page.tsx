import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import EcommerceWebsiteLanding from "@/components/lp/views/EcommerceWebsiteLanding";
import { ecommerceFaqs, ecommerceWebsiteSeo } from "@/data/seo-ecommerce-website";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: ecommerceWebsiteSeo.title,
  description: ecommerceWebsiteSeo.description,
  path: ecommerceWebsiteSeo.path,
});

export default function EcommerceWebsitePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Ecommerce Website Development",
            description: ecommerceWebsiteSeo.description,
            path: ecommerceWebsiteSeo.path,
          }),
          faqSchema(ecommerceFaqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <EcommerceWebsiteLanding />
    </>
  );
}
