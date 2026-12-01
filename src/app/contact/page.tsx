import type { Metadata } from "next";
import ContactView from "@/components/lp/views/ContactView";
import SeoPageShell from "@/components/seo/SeoPageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Rise With Tech | Delhi, India",
  description:
    "Contact Rise With Tech — Delhi-based web, software, AI and digital marketing company serving businesses across India. Book a discovery call.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SeoPageShell>
      <ContactView />
    </SeoPageShell>
  );
}
