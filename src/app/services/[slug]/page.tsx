import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceView from "@/components/lp/views/ServiceView";
import SeoPageShell from "@/components/seo/SeoPageShell";
import JsonLd from "@/components/seo/JsonLd";
import {
  allServiceSlugs,
  getServiceBySeoSlug,
  getServiceSeo,
} from "@/data/seo-services";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const seo = getServiceSeo(slug);
  if (!seo) return {};
  return buildMetadata({
    title: seo.title,
    description: seo.description,
    path: `/services/${slug}`,
  });
}

export default async function ServiceSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const seo = getServiceSeo(slug);
  const service = getServiceBySeoSlug(slug);
  if (!seo || !service) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.shortLabel, href: `/services/${slug}` },
  ];

  return (
    <SeoPageShell>
      <JsonLd
        data={[
          serviceSchema({
            name: seo.h1,
            description: seo.description,
            path: `/services/${slug}`,
          }),
          faqSchema(seo.faqs),
        ]}
      />
      <ServiceView service={service} seo={seo} crumbs={crumbs} />
    </SeoPageShell>
  );
}
