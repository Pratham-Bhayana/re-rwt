import type { Metadata } from "next";
import AboutView from "@/components/lp/views/AboutView";
import SeoPageShell from "@/components/seo/SeoPageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About Rise With Tech — Digital Company in Delhi, India",
  description:
    "Rise With Tech is a Delhi-based digital technology company helping businesses across India design, build, automate and scale with websites, software, AI and marketing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SeoPageShell>
      <AboutView />
    </SeoPageShell>
  );
}
