import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import TravelWebsiteLanding from "@/components/lp/views/TravelWebsiteLanding";
import { travelFaqs, travelWebsiteSeo } from "@/data/seo-travel-website";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: travelWebsiteSeo.title,
  description: travelWebsiteSeo.description,
  path: travelWebsiteSeo.path,
});

export default function TravelWebsitePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Travel Website Development",
            description: travelWebsiteSeo.description,
            path: travelWebsiteSeo.path,
          }),
          faqSchema(travelFaqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <TravelWebsiteLanding />
    </>
  );
}
