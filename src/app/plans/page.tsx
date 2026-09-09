import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import Header from "@/components/Header";
import PlansCategorySection from "@/components/plans/PlansCategorySection";
import PlansCta from "@/components/plans/PlansCta";
import PlansEnterprise from "@/components/plans/PlansEnterprise";
import PlansHero from "@/components/plans/PlansHero";
import PlansNav from "@/components/plans/PlansNav";
import PlansNote from "@/components/plans/PlansNote";
import { pricingCategories } from "@/data/plans";

export const metadata: Metadata = {
  title: "Plans & Pricing — Rise With Tech",
  description:
    "Flexible plans for every stage of growth — websites, branding, mobile apps, custom software, ERP, AI, FinTech, marketing, and support packages tailored to your business.",
  openGraph: {
    title: "Plans & Pricing — Rise With Tech",
    description:
      "Structured pricing across websites, apps, ERP, AI automation, branding, marketing, and enterprise engagements.",
    type: "website",
  },
};

export default function PlansPage() {
  return (
    <>
      <Header />
      <main>
        <PlansHero />
        <PlansNav />
        {pricingCategories.map((category, index) => (
          <PlansCategorySection
            key={category.id}
            category={category}
            index={index}
          />
        ))}
        <PlansEnterprise />
        <PlansNote />
        <PlansCta />
        <ContactSection />
      </main>
    </>
  );
}
