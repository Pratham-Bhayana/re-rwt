import Header from "@/components/Header";
import Cta from "@/components/lp/Cta";
import { FAQS } from "@/components/lp/data";
import Faq from "@/components/lp/Faq";
import Hero from "@/components/lp/Hero";
import Pricing from "@/components/lp/Pricing";
import Process from "@/components/lp/Process";
import Sectors from "@/components/lp/Sectors";
import Services from "@/components/lp/Services";
import Story from "@/components/lp/Story";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/schema";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = buildMetadata({
  title: "Web, Software & AI Development Company in India | RWT",
  description:
    "Websites, custom software, mobile apps, AI automation, ERP and digital marketing for businesses across India. Delhi-based, one team end to end.",
  path: "/",
});

const homeFaqs = FAQS.map((f) => ({ question: f.q, answer: f.a }));

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <Header />
      <main className="lp">
        <Hero />
        <Story />
        <Services />
        <Process />
        <Sectors />
        <Pricing />
        <Faq />
        <Cta />
      </main>
    </>
  );
}
