import type { Metadata } from "next";
import PlansIndexView from "@/components/lp/views/PlansIndexView";
import SeoPageShell from "@/components/seo/SeoPageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Website, App & Software Pricing in India | RWT",
  description:
    "Website, app and software development pricing in India. Transparent packages from starter websites at ₹25,000 to enterprise ERP, AI and FinTech platforms.",
  path: "/plans",
});

export default function PlansPage() {
  return (
    <SeoPageShell>
      <PlansIndexView />
    </SeoPageShell>
  );
}
