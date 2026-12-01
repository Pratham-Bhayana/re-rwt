import type { Metadata } from "next";
import ServicesIndexView from "@/components/lp/views/ServicesIndexView";
import SeoPageShell from "@/components/seo/SeoPageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "IT & Digital Services in India | Rise With Tech",
  description:
    "IT and digital services in India — websites, custom software, ERP, AI, FinTech, mobile apps, branding, marketing and support from one Delhi-based team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <SeoPageShell>
      <ServicesIndexView />
    </SeoPageShell>
  );
}
