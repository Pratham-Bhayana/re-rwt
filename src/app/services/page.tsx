import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import Header from "@/components/Header";
import ServicesCatalog from "@/components/services/ServicesCatalog";
import ServicesCta from "@/components/services/ServicesCta";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesIndustries from "@/components/services/ServicesIndustries";
import ServicesIntro from "@/components/services/ServicesIntro";
import ServicesWhy from "@/components/services/ServicesWhy";

export const metadata: Metadata = {
  title: "Services — Rise With Tech",
  description:
    "From websites and software to AI, ERP, branding, automation, and digital growth — Rise With Tech provides the systems and technology modern businesses need to build, operate, and scale.",
  openGraph: {
    title: "Services — Rise With Tech",
    description:
      "End-to-end digital services: websites, custom software, ERP, AI automation, FinTech, mobile apps, branding, marketing, and support.",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServicesIntro />
        <ServicesCatalog />
        <ServicesIndustries />
        <ServicesWhy />
        <ServicesCta />
        <ContactSection />
      </main>
    </>
  );
}
