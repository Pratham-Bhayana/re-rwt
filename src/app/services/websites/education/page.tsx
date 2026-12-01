import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import EducationWebsiteLanding from "@/components/lp/views/EducationWebsiteLanding";
import { eduFaqs, educationWebsiteSeo } from "@/data/seo-education-website";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: educationWebsiteSeo.title,
  description: educationWebsiteSeo.description,
  path: educationWebsiteSeo.path,
});

export default function EducationWebsitePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Education Website Development",
            description: educationWebsiteSeo.description,
            path: educationWebsiteSeo.path,
          }),
          faqSchema(eduFaqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <EducationWebsiteLanding />
    </>
  );
}
