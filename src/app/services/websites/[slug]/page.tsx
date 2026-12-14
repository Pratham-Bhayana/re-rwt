import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import VerticalWebsiteLanding from "@/components/lp/views/VerticalWebsiteLanding";
import {
  getRemainingWebsite,
  remainingWebsiteSlugs,
} from "@/data/seo-remaining-websites";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return remainingWebsiteSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getRemainingWebsite(slug);
  if (!page) return {};
  return buildMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: page.seo.path,
  });
}

export default async function RemainingWebsitePage({ params }: PageProps) {
  const { slug } = await params;
  const page = getRemainingWebsite(slug);
  if (!page) notFound();

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: `${page.name} Website Development`,
            description: page.seo.description,
            path: page.seo.path,
          }),
          faqSchema(page.faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <VerticalWebsiteLanding page={page} />
    </>
  );
}
