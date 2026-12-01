import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlanView from "@/components/lp/views/PlanView";
import SeoPageShell from "@/components/seo/SeoPageShell";
import JsonLd from "@/components/seo/JsonLd";
import { allPlanSlugs, getPlanPageModel } from "@/data/seo-plans";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, offerSchema } from "@/lib/seo/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allPlanSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = getPlanPageModel(slug);
  if (!model) return {};
  return buildMetadata({
    title: model.seo.title,
    description: model.seo.description,
    path: `/plans/${slug}`,
  });
}

export default async function PlanSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const model = getPlanPageModel(slug);
  if (!model) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Plans", href: "/plans" },
    { name: model.plan.name, href: `/plans/${slug}` },
  ];

  return (
    <SeoPageShell>
      <JsonLd
        data={[
          offerSchema({
            name: model.plan.name,
            description: model.seo.description,
            path: `/plans/${slug}`,
            price: model.plan.price,
          }),
          faqSchema(model.seo.faqs),
        ]}
      />
      <PlanView model={model} crumbs={crumbs} />
    </SeoPageShell>
  );
}
