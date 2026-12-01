import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import StartupWebsiteLanding from "@/components/lp/views/StartupWebsiteLanding";
import { startupFaqs, startupWebsiteSeo } from "@/data/seo-startup-website";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: startupWebsiteSeo.title,
  description: startupWebsiteSeo.description,
  path: startupWebsiteSeo.path,
});

export default function StartupWebsitePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Startup Website Development",
            description: startupWebsiteSeo.description,
            path: startupWebsiteSeo.path,
          }),
          faqSchema(startupFaqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <StartupWebsiteLanding />
    </>
  );
}
